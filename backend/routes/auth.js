import express from 'express';
import bcrypt from 'bcryptjs';
import { generateToken, authenticateToken } from '../middleware/auth.js';
import { isMongoConnected, UserModel } from '../db/mongo.js';

const router = express.Router();

// In-memory store (serves as primary fallback when MongoDB is unavailable or in unit-test mode)
export const USER_DATABASE = new Map([
  ['candidate@skillbridge.io', {
    id: 'user_sachin_yadav',
    email: 'candidate@skillbridge.io',
    name: 'Sachin Yadav',
    passwordHash: '$2b$10$Yr9/PRjAxoIGVLUbIpCXLOcZ.G8goBx08mYrsJTTIO0vNxn1Ya8Cq',
    createdAt: new Date().toISOString()
  }],
  ['demo@skillbridge.io', {
    id: 'user_demo_candidate',
    email: 'demo@skillbridge.io',
    name: 'Demo Candidate',
    passwordHash: '$2b$10$eBaBRukxOjB9.WZzu.um..bOitSRoeqlaMr8CFYD0C.Zietu2ueYa',
    createdAt: new Date().toISOString()
  }]
]);
export const USER_SAVED_RESUMES = new Map(); // Map<userId, Array<Resume>>
export const OTP_STORE = new Map();

function generate6DigitOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

function validateEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateIdentifier(identifier) {
  const clean = String(identifier || '').trim();
  if (!clean) return false;
  if (clean.includes('@')) return validateEmail(clean);
  return /^[a-zA-Z0-9._-]{3,40}$/.test(clean);
}

function toStorageEmail(identifier) {
  const clean = String(identifier || '').toLowerCase().trim();
  if (clean.includes('@')) return clean;
  return `${clean}@skillbridge.id`;
}

async function findUserByIdentifier(rawIdentifier) {
  const clean = String(rawIdentifier || '').toLowerCase().trim();
  if (!clean) return null;

  if (clean.includes('@')) {
    return findUserByEmail(clean);
  }

  // Try normalized custom ID email first (e.g., sachin123 -> sachin123@skillbridge.id)
  const syntheticMatch = await findUserByEmail(`${clean}@skillbridge.id`);
  if (syntheticMatch) return syntheticMatch;

  // Fallback: match by exact userId or email local-part in MongoDB or in-memory store
  if (isMongoConnected()) {
    const doc = await UserModel.findOne({
      $or: [
        { userId: clean },
        { email: new RegExp(`^${clean.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}@`, 'i') }
      ]
    }).lean();
    if (doc) {
      return {
        id: doc.userId,
        email: doc.email,
        name: doc.name,
        passwordHash: doc.passwordHash,
        createdAt: doc.createdAt
      };
    }
  }

  for (const [, userObj] of USER_DATABASE.entries()) {
    const localPart = String(userObj.email || '').split('@')[0].toLowerCase();
    if (String(userObj.id || '').toLowerCase() === clean || localPart === clean) {
      return userObj;
    }
  }
  return null;
}

function validatePassword(password) {
  return typeof password === 'string' && password.length >= 6;
}

export function formatNameFromEmail(email, providedName = '') {
  if (providedName && typeof providedName === 'string' && providedName.trim().length > 1) {
    return providedName.trim();
  }
  const username = String(email || '').split('@')[0] || '';
  const cleanParts = username
    .replace(/[0-9]+/g, ' ')
    .replace(/[._\-+]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (cleanParts.length > 0 && cleanParts.join(' ').length >= 3) {
    return cleanParts.map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ');
  }

  const rawClean = username.replace(/[._\-+]/g, ' ').trim();
  if (rawClean.length > 0) {
    return rawClean.split(/\s+/).map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ');
  }

  return 'Candidate';
}

async function findUserByEmail(normalizedEmail) {
  if (isMongoConnected()) {
    const doc = await UserModel.findOne({ email: normalizedEmail }).lean();
    if (doc) {
      return {
        id: doc.userId,
        email: doc.email,
        name: doc.name,
        passwordHash: doc.passwordHash,
        createdAt: doc.createdAt
      };
    }
  }
  return USER_DATABASE.get(normalizedEmail) || null;
}

async function upsertUser(userObj) {
  USER_DATABASE.set(userObj.email, userObj);
  if (isMongoConnected()) {
    await UserModel.findOneAndUpdate(
      { email: userObj.email },
      {
        userId: userObj.id,
        email: userObj.email,
        name: userObj.name,
        passwordHash: userObj.passwordHash
      },
      { upsert: true, returnDocument: 'after' }
    );
  }
  return userObj;
}

// POST /api/auth/send-otp
router.post('/send-otp', async (req, res) => {
  try {
    const { email, password, name } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Both email and password are required.' });
    }
    if (!validateEmail(email)) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }
    if (!validatePassword(password)) {
      return res.status(400).json({ error: 'Password must be at least 6 characters in length.' });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const existingUser = await findUserByEmail(normalizedEmail);

    let passwordHash = null;
    let isNewUser = false;

    if (existingUser) {
      const isMatch = await bcrypt.compare(password, existingUser.passwordHash);
      if (!isMatch) {
        return res.status(401).json({ error: 'Invalid password. Please verify your credentials.' });
      }
      passwordHash = existingUser.passwordHash;
    } else {
      isNewUser = true;
      passwordHash = await bcrypt.hash(password, 10);
    }

    const otp = generate6DigitOtp();
    const expiresAt = Date.now() + 10 * 60 * 1000;
    const chosenName = formatNameFromEmail(normalizedEmail, name || existingUser?.name);

    OTP_STORE.set(normalizedEmail, {
      otp,
      expiresAt,
      passwordHash,
      isNewUser,
      name: chosenName
    });

    return res.json({
      success: true,
      message: `OTP sent successfully to ${normalizedEmail}.`,
      email: normalizedEmail,
      otp,
      expiresInSeconds: 600
    });
  } catch (err) {
    console.error('Send OTP error:', err.message);
    return res.status(500).json({ error: 'Failed to generate verification OTP.' });
  }
});

// POST /api/auth/verify-otp
router.post('/verify-otp', async (req, res) => {
  try {
    const { email, otp, name } = req.body;

    if (!email || !otp) {
      return res.status(400).json({ error: 'Email and 6-digit OTP code are required.' });
    }

    const normalizedEmail = String(email).toLowerCase().trim();
    const record = OTP_STORE.get(normalizedEmail);

    if (!record) {
      return res.status(400).json({ error: 'No active OTP request found for this email. Please request a new code.' });
    }
    if (Date.now() > record.expiresAt) {
      OTP_STORE.delete(normalizedEmail);
      return res.status(400).json({ error: 'OTP has expired. Please request a fresh code.' });
    }
    if (String(otp).trim() !== record.otp) {
      return res.status(400).json({ error: 'Invalid OTP code. Please enter the correct 6-digit code.' });
    }

    OTP_STORE.delete(normalizedEmail);

    let user = await findUserByEmail(normalizedEmail);
    const chosenName = (name && String(name).trim().length > 0)
      ? String(name).trim()
      : (record.name && !/^[a-z0-9_.-]+$/i.test(record.name))
      ? record.name
      : formatNameFromEmail(normalizedEmail, record.name);

    if (!user) {
      user = {
        id: `user_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
        email: normalizedEmail,
        name: chosenName,
        passwordHash: record.passwordHash,
        createdAt: new Date().toISOString()
      };
      await upsertUser(user);
    } else if (name && String(name).trim().length > 0) {
      user = { ...user, name: String(name).trim() };
      await upsertUser(user);
    }

    const token = generateToken({ id: user.id, email: user.email, name: user.name });
    return res.json({
      success: true,
      message: 'Authentication successful.',
      token,
      user: { id: user.id, email: user.email, name: user.name }
    });
  } catch (err) {
    console.error('Verify OTP error:', err.message);
    return res.status(500).json({ error: 'Failed to verify OTP.' });
  }
});

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { email, userId, identifier, password, name } = req.body;
    const rawId = email || userId || identifier;

    if (!rawId || !password) {
      return res.status(400).json({ error: 'User ID or Email and password are required.' });
    }
    if (!validateIdentifier(rawId)) {
      return res.status(400).json({ error: 'Please provide a valid Email or User ID (min 3 letters/numbers).' });
    }
    if (!validatePassword(password)) {
      return res.status(400).json({ error: 'Password must be at least 6 characters in length.' });
    }

    const normalizedEmail = toStorageEmail(rawId);
    const existing = await findUserByEmail(normalizedEmail);
    if (existing) {
      return res.status(409).json({ error: 'An account with this User ID or Email already exists.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const cleanId = String(rawId).toLowerCase().trim();
    const newUser = {
      id: `user_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      email: normalizedEmail,
      name: (name && String(name).trim()) ? String(name).trim() : formatNameFromEmail(cleanId),
      passwordHash: hashedPassword,
      createdAt: new Date().toISOString()
    };

    await upsertUser(newUser);
    const token = generateToken({ id: newUser.id, email: newUser.email, name: newUser.name });

    return res.status(201).json({
      success: true,
      message: 'Account created and signed in successfully.',
      token,
      user: { id: newUser.id, email: newUser.email, name: newUser.name }
    });
  } catch (err) {
    console.error('Registration error:', err.message);
    return res.status(500).json({ error: 'Internal registration error.' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, userId, identifier, password, name } = req.body;
    const rawId = email || userId || identifier;

    if (!rawId || !password) {
      return res.status(400).json({ error: 'User ID / Email and password are required.' });
    }

    const user = await findUserByIdentifier(rawId);

    if (!user) {
      return res.status(401).json({ error: 'Invalid User ID / Email or password.' });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid User ID / Email or password.' });
    }

    if (name && String(name).trim().length > 0) {
      user.name = String(name).trim();
      await upsertUser(user);
    }

    const token = generateToken({ id: user.id, email: user.email, name: user.name });
    return res.json({
      success: true,
      message: 'Signed in successfully.',
      token,
      user: { id: user.id, email: user.email, name: user.name }
    });
  } catch (err) {
    console.error('Login error:', err.message);
    return res.status(500).json({ error: 'Internal authentication error.' });
  }
});

// GET /api/auth/me
router.get('/me', authenticateToken, (req, res) => {
  return res.json({
    success: true,
    user: req.user
  });
});

// PUT /api/auth/profile
router.put('/profile', authenticateToken, async (req, res) => {
  try {
    const { name } = req.body;
    if (!name || String(name).trim().length === 0) {
      return res.status(400).json({ error: 'Name cannot be empty.' });
    }
    const cleanName = String(name).trim();
    const normalizedEmail = req.user.email.toLowerCase().trim();
    const user = await findUserByEmail(normalizedEmail);
    if (user) {
      user.name = cleanName;
      await upsertUser(user);
    }
    const updatedUser = { id: req.user.id, email: req.user.email, name: cleanName };
    const newToken = generateToken(updatedUser);
    return res.json({
      success: true,
      message: 'Profile name updated successfully.',
      user: updatedUser,
      token: newToken
    });
  } catch (err) {
    console.error('Update profile error:', err.message);
    return res.status(500).json({ error: 'Failed to update profile name.' });
  }
});

export default router;
