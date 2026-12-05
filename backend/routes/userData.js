import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import { USER_SAVED_RESUMES } from './auth.js';
import {
  isMongoConnected,
  SavedResumeModel,
  AnalysisHistoryModel,
  JobApplicationModel
} from '../db/mongo.js';

const router = express.Router();

export const USER_SAVED_APPLICATIONS = new Map(); // Map<userId, Array<JobApplication>>
export const USER_ANALYSIS_HISTORY = new Map();   // Map<userId, Array<AnalysisEntry>>

// --------------------------------------------------------------------------
// RESUMES ENDPOINTS
// --------------------------------------------------------------------------

router.get('/resumes', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    if (isMongoConnected()) {
      const docs = await SavedResumeModel.find({ ownerId: userId }).sort({ updatedAt: -1 }).lean();
      return res.json({ success: true, resumes: docs.map(d => d.payload) });
    }
    const list = USER_SAVED_RESUMES.get(userId) || [];
    return res.json({ success: true, resumes: list });
  } catch (err) {
    console.error('Fetch resumes error:', err.message);
    return res.status(500).json({ error: 'Failed to retrieve saved resumes.' });
  }
});

router.post('/resumes', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const { resume } = req.body;

    if (!resume || typeof resume !== 'object') {
      return res.status(400).json({ error: 'Valid resume payload required.' });
    }

    const existingList = USER_SAVED_RESUMES.get(userId) || [];
    const resumeId = resume.id || `resume_${Date.now()}`;

    const savedEntry = {
      ...resume,
      id: resumeId,
      ownerId: userId,
      updatedAt: new Date().toISOString()
    };

    const updatedList = [savedEntry, ...existingList.filter(r => r.id !== resumeId)];
    USER_SAVED_RESUMES.set(userId, updatedList);

    if (isMongoConnected()) {
      await SavedResumeModel.findOneAndUpdate(
        { ownerId: userId, resumeId },
        { ownerId: userId, resumeId, payload: savedEntry },
        { upsert: true, returnDocument: 'after' }
      );
    }

    return res.status(201).json({
      success: true,
      message: 'Resume saved to your secure profile.',
      resume: savedEntry
    });
  } catch (err) {
    console.error('Save resume error:', err.message);
    return res.status(500).json({ error: 'Failed to save resume.' });
  }
});

router.delete('/resumes/:id', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const resumeId = req.params.id;

    const existingList = USER_SAVED_RESUMES.get(userId) || [];
    USER_SAVED_RESUMES.set(userId, existingList.filter(r => r.id !== resumeId));

    if (isMongoConnected()) {
      await SavedResumeModel.deleteOne({ ownerId: userId, resumeId });
    }

    return res.json({ success: true, message: 'Resume deleted.' });
  } catch (err) {
    console.error('Delete resume error:', err.message);
    return res.status(500).json({ error: 'Failed to delete resume.' });
  }
});

// --------------------------------------------------------------------------
// ATS ANALYSIS HISTORY ENDPOINTS (MongoDB + Fallback)
// --------------------------------------------------------------------------

router.get('/analyses', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    if (isMongoConnected()) {
      const docs = await AnalysisHistoryModel.find({ ownerId: userId })
        .sort({ createdAt: -1 })
        .limit(25)
        .lean();
      return res.json({
        success: true,
        analyses: docs.map(d => ({
          id: d.analysisId,
          resumeName: d.resumeName,
          targetRole: d.targetRole,
          atsScore: d.atsScore,
          matchPercentage: d.matchPercentage,
          ratingTier: d.ratingTier,
          hasCustomJD: d.hasCustomJD,
          components: d.components,
          matchedSkills: d.matchedSkills,
          missingSkills: d.missingSkills,
          date: d.createdAt ? new Date(d.createdAt).toLocaleDateString() : new Date().toLocaleDateString(),
          createdAt: d.createdAt
        }))
      });
    }
    const list = USER_ANALYSIS_HISTORY.get(userId) || [];
    return res.json({ success: true, analyses: list });
  } catch (err) {
    console.error('Fetch analyses error:', err.message);
    return res.status(500).json({ error: 'Failed to fetch analysis history.' });
  }
});

router.post('/analyses', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const { entry } = req.body;
    if (!entry || typeof entry.atsScore !== 'number') {
      return res.status(400).json({ error: 'Valid analysis entry with atsScore is required.' });
    }

    const analysisId = entry.id || `analysis_${Date.now()}`;
    const record = {
      id: analysisId,
      ownerId: userId,
      resumeName: String(entry.resumeName || 'Candidate Resume').slice(0, 120),
      targetRole: String(entry.targetRole || 'Full Stack Developer').slice(0, 120),
      atsScore: Math.max(0, Math.min(100, Math.round(entry.atsScore))),
      matchPercentage: Math.max(0, Math.min(100, Math.round(entry.matchPercentage || 0))),
      ratingTier: String(entry.ratingTier || ''),
      hasCustomJD: Boolean(entry.hasCustomJD),
      components: entry.components || {},
      matchedSkills: Array.isArray(entry.matchedSkills) ? entry.matchedSkills.slice(0, 30) : [],
      missingSkills: Array.isArray(entry.missingSkills) ? entry.missingSkills.slice(0, 30) : [],
      date: entry.date || new Date().toLocaleDateString(),
      createdAt: new Date().toISOString()
    };

    const existingList = USER_ANALYSIS_HISTORY.get(userId) || [];
    USER_ANALYSIS_HISTORY.set(userId, [record, ...existingList.filter(a => a.id !== analysisId)].slice(0, 25));

    if (isMongoConnected()) {
      await AnalysisHistoryModel.findOneAndUpdate(
        { ownerId: userId, analysisId },
        {
          analysisId,
          ownerId: userId,
          resumeName: record.resumeName,
          targetRole: record.targetRole,
          atsScore: record.atsScore,
          matchPercentage: record.matchPercentage,
          ratingTier: record.ratingTier,
          hasCustomJD: record.hasCustomJD,
          components: record.components,
          matchedSkills: record.matchedSkills,
          missingSkills: record.missingSkills
        },
        { upsert: true, returnDocument: 'after' }
      );
    }

    return res.status(201).json({ success: true, analysis: record });
  } catch (err) {
    console.error('Save analysis error:', err.message);
    return res.status(500).json({ error: 'Failed to save analysis history.' });
  }
});

router.delete('/analyses/:id', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const analysisId = req.params.id;

    const existingList = USER_ANALYSIS_HISTORY.get(userId) || [];
    USER_ANALYSIS_HISTORY.set(userId, existingList.filter(a => a.id !== analysisId));

    if (isMongoConnected()) {
      await AnalysisHistoryModel.deleteOne({ ownerId: userId, analysisId });
    }

    return res.json({ success: true, message: 'Analysis record deleted.' });
  } catch (err) {
    console.error('Delete analysis error:', err.message);
    return res.status(500).json({ error: 'Failed to delete analysis record.' });
  }
});

// --------------------------------------------------------------------------
// JOB APPLICATIONS ENDPOINTS
// --------------------------------------------------------------------------

router.get('/applications', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    if (isMongoConnected()) {
      const docs = await JobApplicationModel.find({ ownerId: userId }).sort({ updatedAt: -1 }).lean();
      return res.json({ success: true, applications: docs.map(d => d.payload) });
    }
    const list = USER_SAVED_APPLICATIONS.get(userId) || [];
    return res.json({ success: true, applications: list });
  } catch (err) {
    console.error('Fetch applications error:', err.message);
    return res.status(500).json({ error: 'Failed to retrieve tracked applications.' });
  }
});

router.post('/applications', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const { application, applications } = req.body;

    if (Array.isArray(applications)) {
      const sanitized = applications.map(app => ({
        ...app,
        id: app.id || `app_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        ownerId: userId,
        updatedAt: new Date().toISOString()
      }));
      USER_SAVED_APPLICATIONS.set(userId, sanitized);

      if (isMongoConnected()) {
        await JobApplicationModel.deleteMany({ ownerId: userId });
        if (sanitized.length > 0) {
          await JobApplicationModel.insertMany(
            sanitized.map(app => ({ ownerId: userId, appId: app.id, payload: app }))
          );
        }
      }
      return res.json({ success: true, applications: sanitized });
    }

    if (!application || !application.company || !application.title) {
      return res.status(400).json({ error: 'Company and Job Title are required.' });
    }

    const existingList = USER_SAVED_APPLICATIONS.get(userId) || [];
    const appId = application.id || `app_${Date.now()}`;

    const newEntry = {
      ...application,
      id: appId,
      ownerId: userId,
      updatedAt: new Date().toISOString()
    };

    const updatedList = [newEntry, ...existingList.filter(a => a.id !== appId)];
    USER_SAVED_APPLICATIONS.set(userId, updatedList);

    if (isMongoConnected()) {
      await JobApplicationModel.findOneAndUpdate(
        { ownerId: userId, appId },
        { ownerId: userId, appId, payload: newEntry },
        { upsert: true, returnDocument: 'after' }
      );
    }

    return res.status(201).json({
      success: true,
      message: 'Job application saved.',
      application: newEntry
    });
  } catch (err) {
    console.error('Save application error:', err.message);
    return res.status(500).json({ error: 'Failed to save job application.' });
  }
});

router.delete('/applications/:id', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const appId = req.params.id;

    const existingList = USER_SAVED_APPLICATIONS.get(userId) || [];
    USER_SAVED_APPLICATIONS.set(userId, existingList.filter(a => a.id !== appId));

    if (isMongoConnected()) {
      await JobApplicationModel.deleteOne({ ownerId: userId, appId });
    }

    return res.json({ success: true, message: 'Application removed from tracker.' });
  } catch (err) {
    console.error('Delete application error:', err.message);
    return res.status(500).json({ error: 'Failed to delete job application.' });
  }
});

export default router;
