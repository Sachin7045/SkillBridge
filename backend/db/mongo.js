import mongoose from 'mongoose';

let mongoConnected = false;

export function isMongoConnected() {
  return mongoConnected && mongoose.connection.readyState === 1;
}

export async function connectMongoDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri || process.env.NODE_ENV === 'test') {
    mongoConnected = false;
    return false;
  }

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 3000
    });
    mongoConnected = true;
    console.log('[MongoDB] Connected successfully to', uri.replace(/\/\/([^:]+):([^@]+)@/, '//***:***@'));
    return true;
  } catch (err) {
    mongoConnected = false;
    console.warn('[MongoDB] Connection unavailable, using in-memory fallback store:', err.message);
    return false;
  }
}

const userSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, unique: true, index: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: String, default: 'Candidate' },
    passwordHash: { type: String, required: true }
  },
  { timestamps: true }
);

const savedResumeSchema = new mongoose.Schema(
  {
    resumeId: { type: String, required: true, index: true },
    ownerId: { type: String, required: true, index: true },
    payload: { type: mongoose.Schema.Types.Mixed, required: true }
  },
  { timestamps: true }
);
savedResumeSchema.index({ ownerId: 1, resumeId: 1 }, { unique: true });

const analysisHistorySchema = new mongoose.Schema(
  {
    analysisId: { type: String, required: true, index: true },
    ownerId: { type: String, required: true, index: true },
    resumeName: { type: String, default: 'Resume' },
    targetRole: { type: String, default: 'Full Stack Developer' },
    atsScore: { type: Number, required: true },
    matchPercentage: { type: Number, default: 0 },
    ratingTier: { type: String, default: '' },
    hasCustomJD: { type: Boolean, default: false },
    components: { type: mongoose.Schema.Types.Mixed, default: {} },
    matchedSkills: { type: [String], default: [] },
    missingSkills: { type: [String], default: [] }
  },
  { timestamps: true }
);
analysisHistorySchema.index({ ownerId: 1, createdAt: -1 });

const jobApplicationSchema = new mongoose.Schema(
  {
    appId: { type: String, required: true, index: true },
    ownerId: { type: String, required: true, index: true },
    payload: { type: mongoose.Schema.Types.Mixed, required: true }
  },
  { timestamps: true }
);
jobApplicationSchema.index({ ownerId: 1, appId: 1 }, { unique: true });

export const UserModel = mongoose.models.User || mongoose.model('User', userSchema);
export const SavedResumeModel = mongoose.models.SavedResume || mongoose.model('SavedResume', savedResumeSchema);
export const AnalysisHistoryModel = mongoose.models.AnalysisHistory || mongoose.model('AnalysisHistory', analysisHistorySchema);
export const JobApplicationModel = mongoose.models.JobApplication || mongoose.model('JobApplication', jobApplicationSchema);

