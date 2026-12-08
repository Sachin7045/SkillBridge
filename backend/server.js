import express from 'express';
import cors from 'cors';
import multer from 'multer';
import dotenv from 'dotenv';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

// Routes, DB, and Middleware
import authRoutes from './routes/auth.js';
import userDataRoutes from './routes/userData.js';
import { optionalAuth } from './middleware/auth.js';
import { connectMongoDB, isMongoConnected } from './db/mongo.js';

// Services and Data
import { SAMPLE_RESUMES } from './data/sampleResumes.js';
import { ROLE_TAXONOMY, POWER_ACTION_VERBS, WEAK_PASSIVE_VERBS } from './data/roleKeywords.js';
import { parseResumeFile, extractResumeStructure } from './services/resumeParser.js';
import { analyzeResume } from './services/atsAnalyzer.js';
import { 
  generateQuestions, 
  evaluateAnswer, 
  generateRoadmap, 
  optimizeBullet, 
  generateCoverLetter,
  chatCareerAdvisor
} from './services/aiService.js';
import {
  COMPANY_PREP_GUIDES,
  TCS_INTERVIEW_QUESTIONS,
  WIPRO_INTERVIEW_QUESTIONS,
  getCompanyQuestions
} from './data/companyInterviewBank.js';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5001;
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173';

// 1. Security Headers via Helmet
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));

// 2. Strict CORS Configuration
app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin, localhost, configured CORS_ORIGIN, or vercel preview domains
    if (!origin || origin.startsWith('http://localhost') || origin.endsWith('.vercel.app') || origin === CORS_ORIGIN) {
      callback(null, true);
    } else {
      callback(new Error('Blocked by CORS policy'));
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// 3. Rate Limiting (Prevents brute force & DoS)
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 300, // Max 300 requests per 15 min per IP
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests. Please try again after 15 minutes.' }
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30, // Strict limit on login/register endpoints
  message: { error: 'Too many authentication attempts. Please try again later.' }
});

app.use('/api/', apiLimiter);
app.use('/api/auth/', authLimiter);

// 4. Request Body Size Limits
app.use(express.json({ limit: '5mb' }));

// 5. Secure File Upload Validation (Multer with fileFilter & size limits)
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const allowedMimes = [
      'application/pdf',
      'text/plain',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/msword'
    ];
    const allowedExtensions = ['.pdf', '.docx', '.txt'];
    const fileNameLower = file.originalname.toLowerCase();
    const hasValidExt = allowedExtensions.some(ext => fileNameLower.endsWith(ext));

    if (allowedMimes.includes(file.mimetype) || hasValidExt) {
      cb(null, true);
    } else {
      const err = new Error('Unsupported file type. Only PDF, DOCX, and TXT documents are accepted.');
      err.statusCode = 400;
      cb(err);
    }
  }
});

// 6. Mount Modular Sub-Routers
app.use('/api/auth', authRoutes);
app.use('/api/user-data', userDataRoutes);

// Root route — friendly landing for anyone hitting localhost:5000 directly
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>SkillBridge API</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Segoe UI', system-ui, -apple-system, sans-serif; background: #0a0e1a; color: #e2e8f0; display: flex; align-items: center; justify-content: center; min-height: 100vh; }
        .card { background: linear-gradient(135deg, #111827, #1e1b4b); border: 1px solid rgba(99,102,241,0.3); border-radius: 16px; padding: 48px; max-width: 480px; text-align: center; box-shadow: 0 0 60px rgba(99,102,241,0.1); }
        h1 { font-size: 28px; background: linear-gradient(135deg, #818cf8, #06b6d4); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-bottom: 8px; }
        .badge { display: inline-block; background: #065f46; color: #6ee7b7; font-size: 12px; font-weight: 600; padding: 4px 12px; border-radius: 999px; margin-bottom: 20px; }
        p { color: #94a3b8; line-height: 1.6; margin-bottom: 16px; font-size: 14px; }
        a { color: #818cf8; text-decoration: none; font-weight: 600; }
        a:hover { text-decoration: underline; }
        .endpoints { text-align: left; background: rgba(0,0,0,0.3); border-radius: 8px; padding: 16px; margin-top: 20px; font-size: 13px; font-family: 'Cascadia Code', monospace; }
        .endpoints div { padding: 4px 0; color: #6ee7b7; }
        .endpoints span { color: #94a3b8; }
      </style>
    </head>
    <body>
      <div class="card">
        <h1>🌉 SkillBridge API</h1>
        <div class="badge">● Server Online</div>
        <p>This is the <strong>backend API server</strong>. The user interface runs separately.</p>
        <p>👉 Open <a href="http://localhost:5173">http://localhost:5173</a> for the app.</p>
        <div class="endpoints">
          <div>GET <span>/api/health</span></div>
          <div>GET <span>/api/samples</span></div>
          <div>POST <span>/api/auth/register</span></div>
          <div>POST <span>/api/auth/login</span></div>
          <div>POST <span>/api/analyze</span></div>
        </div>
      </div>
    </body>
    </html>
  `);
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    platform: 'SkillBridge API',
    database: isMongoConnected() ? 'mongodb' : 'memory',
    timestamp: new Date().toISOString(),
    openaiConfigured: Boolean(process.env.OPENAI_API_KEY),
    geminiConfigured: Boolean(process.env.GEMINI_API_KEY)
  });
});

// Get sample resumes
app.get('/api/samples', (req, res) => {
  res.json(SAMPLE_RESUMES);
});

app.get('/api/samples/:id', (req, res) => {
  const resume = SAMPLE_RESUMES.find(r => r.id === req.params.id);
  if (!resume) {
    return res.status(404).json({ error: 'Sample resume not found' });
  }
  res.json(resume);
});

// Get role taxonomy and list of available target roles
app.get('/api/roles', (req, res) => {
  res.json({
    roles: Object.keys(ROLE_TAXONOMY),
    taxonomy: ROLE_TAXONOMY,
    powerVerbs: POWER_ACTION_VERBS,
    weakVerbs: WEAK_PASSIVE_VERBS
  });
});

// Resume file upload & parse endpoint
app.post('/api/resume/upload', optionalAuth, upload.single('file'), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const { buffer, mimetype, originalname } = req.file;

    // Prevent path traversal on original filename
    const sanitizedFilename = originalname.replace(/[^a-zA-Z0-9._-]/g, '_');
    let parsedResume;
    try {
      parsedResume = await parseResumeFile(buffer, mimetype, sanitizedFilename);
    } catch (parseErr) {
      return res.status(400).json({ error: parseErr.message || 'Failed to extract readable resume text.' });
    }

    // Automatically attach an initial analysis
    const analysis = analyzeResume(parsedResume, parsedResume.targetRole || 'Full Stack Developer');

    res.json({
      success: true,
      filename: sanitizedFilename,
      resume: parsedResume,
      analysis
    });
  } catch (err) {
    next(err);
  }
});

// Manual text or JSON resume parse
app.post('/api/resume/parse-text', (req, res) => {
  try {
    const { text } = req.body;
    if (!text || String(text).trim().length < 15) {
      return res.status(400).json({ error: 'Please paste at least 15 characters of resume text.' });
    }
    const parsed = extractResumeStructure(String(text));
    const analysis = analyzeResume(parsed, parsed.targetRole || 'Full Stack Developer');
    res.json({ success: true, resume: parsed, analysis });
  } catch (err) {
    res.status(500).json({ error: 'Failed to parse resume text', details: err.message });
  }
});

// Deep ATS Analysis & Job Description Match
app.post('/api/resume/analyze', (req, res) => {
  try {
    const { resume, targetRole, jobDescription, customJobTitle } = req.body;
    if (!resume || typeof resume !== 'object') {
      return res.status(400).json({ error: 'Resume data required' });
    }

    const analysis = analyzeResume(resume, targetRole, jobDescription, customJobTitle);
    res.json({ success: true, analysis });
  } catch (err) {
    res.status(500).json({ error: 'Failed to analyze resume', details: err.message });
  }
});

// AI Mock Interview: Generate personalized questions
app.post('/api/interview/generate-questions', async (req, res) => {
  try {
    const { resume, category, apiKey, language, refreshSeed } = req.body;
    if (!resume) {
      return res.status(400).json({ error: 'Resume data required' });
    }

    const questions = await generateQuestions(resume, category || 'all', apiKey, language, Number(refreshSeed) || 0);
    res.json({ success: true, questions });
  } catch (err) {
    res.status(500).json({ error: 'Failed to generate questions', details: err.message });
  }
});

// Company-Specific Complete Question Bank (TCS & Wipro All Rounds)
app.get('/api/interview/company-bank', (req, res) => {
  try {
    const { company = 'all', round = 'all' } = req.query || {};
    const questions = getCompanyQuestions(company, round);
    res.json({
      success: true,
      guides: COMPANY_PREP_GUIDES,
      questions,
      counts: {
        tcs: TCS_INTERVIEW_QUESTIONS.length,
        wipro: WIPRO_INTERVIEW_QUESTIONS.length,
        total: TCS_INTERVIEW_QUESTIONS.length + WIPRO_INTERVIEW_QUESTIONS.length
      }
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to load company question bank', details: err.message });
  }
});

// AI Mock Interview: Evaluate Candidate Answer
app.post('/api/interview/evaluate-answer', async (req, res) => {
  try {
    const { question, answer, resumeContext, apiKey, language } = req.body;
    
    // Strict input validation
    if (!question || typeof question !== 'string' || !question.trim()) {
      return res.status(400).json({ error: 'Interview question is required.' });
    }
    if (!answer || typeof answer !== 'string' || !answer.trim()) {
      return res.status(400).json({ error: 'Answer cannot be empty. Please provide a response.' });
    }

    const evaluation = await evaluateAnswer(question.trim(), answer.trim(), resumeContext || {}, apiKey, language);
    res.json({ success: true, evaluation });
  } catch (err) {
    console.error('Interview evaluation error:', err.message);
    res.status(500).json({ error: err.message || 'Failed to evaluate answer' });
  }
});

// Skill Bridge: Generate Learning Roadmap
app.post('/api/roadmap/generate', async (req, res) => {
  try {
    const { resume, targetRole, apiKey, language } = req.body;
    if (!resume) {
      return res.status(400).json({ error: 'Resume data required' });
    }

    const roadmap = await generateRoadmap(resume, targetRole || 'Full Stack Developer', apiKey, language);
    res.json({ success: true, roadmap });
  } catch (err) {
    res.status(500).json({ error: 'Failed to generate roadmap', details: err.message });
  }
});

// AI Bullet Optimizer: STAR rewrite
app.post('/api/bullet/optimize', async (req, res) => {
  try {
    const { bullet, contextTech, apiKey, language } = req.body;
    if (!bullet || String(bullet).trim().length === 0) {
      return res.status(400).json({ error: 'Bullet text is required' });
    }

    const result = await optimizeBullet(bullet, contextTech, apiKey, language);
    res.json({ success: true, result });
  } catch (err) {
    res.status(500).json({ error: 'Failed to optimize bullet', details: err.message });
  }
});

// AI Cover Letter Generator
app.post('/api/cover-letter/generate', async (req, res) => {
  try {
    const { resume, companyName, targetRole, jobDescription, apiKey, language } = req.body;
    if (!resume) {
      return res.status(400).json({ error: 'Resume data required' });
    }

    const coverLetter = await generateCoverLetter(resume, companyName, targetRole, jobDescription, apiKey, language);
    res.json({ success: true, coverLetter });
  } catch (err) {
    res.status(500).json({ error: 'Failed to generate cover letter', details: err.message });
  }
});

// AI Career Chatbot: Interactive Mentorship & Advisory
app.post('/api/career/chat', async (req, res) => {
  try {
    const { messages, resumeContext, apiKey, language } = req.body;
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Messages array is required' });
    }

    const chatResponse = await chatCareerAdvisor(messages, resumeContext || {}, apiKey, language);
    res.json({ 
      success: true, 
      reply: chatResponse.reply || 'Here is my career advisory guidance.',
      suggestions: chatResponse.suggestions || []
    });
  } catch (err) {
    console.error('Career chatbot error:', err.message);
    res.status(500).json({ error: 'Failed to process career chat message', details: err.message });
  }
});

// Real Public GitHub Profile & Repository Analyzer (No hardcoded fake commits)
app.get('/api/github/:username', async (req, res) => {
  try {
    const rawUser = String(req.params.username || '').trim().replace(/^@/, '');
    if (!rawUser || !/^[a-zA-Z0-9-]+$/.test(rawUser)) {
      return res.status(400).json({ error: 'Valid GitHub username is required.' });
    }

    const headers = { 'Accept': 'application/vnd.github+json', 'User-Agent': 'SkillBridge-Analyzer' };
    const [profileRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(rawUser)}`, { headers }),
      fetch(`https://api.github.com/users/${encodeURIComponent(rawUser)}/repos?sort=updated&per_page=10`, { headers })
    ]);

    if (profileRes.status === 404) {
      return res.status(404).json({ error: `GitHub user '${rawUser}' was not found.` });
    }
    if (!profileRes.ok) {
      return res.status(502).json({ error: `GitHub API returned status ${profileRes.status}. Rate limit may apply.` });
    }

    const profile = await profileRes.json();
    const repos = reposRes.ok ? await reposRes.json() : [];
    const totalStars = Array.isArray(repos) ? repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0) : 0;
    const languages = Array.from(new Set((Array.isArray(repos) ? repos : []).map(r => r.language).filter(Boolean)));

    return res.json({
      success: true,
      profile: {
        login: profile.login,
        name: profile.name || profile.login,
        avatarUrl: profile.avatar_url,
        bio: profile.bio || '',
        publicRepos: profile.public_repos || 0,
        followers: profile.followers || 0,
        following: profile.following || 0,
        htmlUrl: profile.html_url,
        totalStars,
        topLanguages: languages,
        recentRepos: (Array.isArray(repos) ? repos : []).slice(0, 6).map(r => ({
          name: r.name,
          description: r.description || '',
          language: r.language || 'Unknown',
          stars: r.stargazers_count || 0,
          forks: r.forks_count || 0,
          url: r.html_url,
          updatedAt: r.updated_at
        }))
      }
    });
  } catch (err) {
    return res.status(502).json({ error: 'Unable to reach GitHub API.', details: err.message });
  }
});

// Centralized Secure Error Handler (Never leaks sensitive stack traces to client)
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'Uploaded file exceeds the maximum 10MB limit.' });
    }
    return res.status(400).json({ error: `File upload error: ${err.message}` });
  }

  const statusCode = err.statusCode || 500;
  const isDev = process.env.NODE_ENV !== 'production';
  return res.status(statusCode).json({
    error: err.message || 'An internal server error occurred.',
    ...(isDev && statusCode >= 500 ? { stack: err.stack } : {})
  });
});

if (process.env.NODE_ENV !== 'test' && !process.env.VERCEL) {
  const startServer = async (portToTry) => {
    await connectMongoDB();
    const server = app.listen(portToTry, () => {
      console.log(`SkillBridge Backend running on http://localhost:${portToTry}`);
    });
    server.on('error', (err) => {
      if ((err.code === 'EADDRINUSE' || err.code === 'EACCES') && portToTry === 5000) {
        console.warn(`[Port ${portToTry} restricted/busy on Windows] Automatically falling back to port 5001...`);
        startServer(5001);
      } else {
        console.error(`Failed to start server on port ${portToTry}:`, err.message);
      }
    });
  };
  startServer(PORT);
} else if (process.env.VERCEL) {
  connectMongoDB();
}

export default app;
