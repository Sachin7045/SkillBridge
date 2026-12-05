import { ROLE_TAXONOMY, POWER_ACTION_VERBS, WEAK_PASSIVE_VERBS } from '../data/roleKeywords.js';

/**
 * Modular, Deterministic 6-Component Weighted ATS & JD Compatibility Engine
 *
 * Weighted Formula (each component scored strictly 0–100 before weighting):
 * - Resume Structure and Sections:   20% (0.20)
 * - Job Description Keyword Match:   30% (0.30)
 * - Skills Relevance:                20% (0.20)
 * - Experience and Achievements:     15% (0.15)
 * - Formatting and Readability:      10% (0.10)
 * - Education and Certifications:     5% (0.05)
 *
 * Final ATS Score = clamp(0, 100, round(
 *   structure*0.20 + keywords*0.30 + skills*0.20 +
 *   experience*0.15 + formatting*0.10 + education*0.05
 * ))
 */

const KEYWORD_ALIASES = {
  'react': ['react.js', 'reactjs'],
  'next.js': ['nextjs'],
  'vue.js': ['vue', 'vuejs'],
  'node.js': ['node', 'nodejs'],
  'typescript': ['ts'],
  'javascript': ['js', 'ecmascript'],
  'postgresql': ['postgres', 'psql'],
  'mongodb': ['mongo'],
  'aws': ['amazon web services', 'ec2', 's3', 'aws lambda', 'ecs', 'eks'],
  'gcp': ['google cloud', 'google cloud platform'],
  'kubernetes': ['k8s'],
  'docker': ['containerization', 'containers'],
  'ci/cd': ['continuous integration', 'continuous delivery', 'github actions', 'gitlab ci', 'jenkins', 'circleci'],
  'rest apis': ['rest', 'restful api', 'rest api', 'restful apis'],
  'graphql': ['gql'],
  'tailwind css': ['tailwind', 'tailwindcss'],
  'microservices': ['microservice', 'service-oriented architecture'],
  'scikit-learn': ['sklearn', 'scikit learn'],
  'llms': ['llm', 'large language model', 'large language models'],
  'agile/scrum': ['agile', 'scrum'],
  'accessibility (a11y)': ['accessibility', 'a11y', 'wcag']
};

// Related families used strictly to identify PARTIAL skill alignment (never counted as full exact matches)
const PARTIAL_SKILL_FAMILIES = {
  'typescript': ['javascript'],
  'next.js': ['react', 'react.js'],
  'kubernetes': ['docker', 'helm', 'ecs'],
  'terraform': ['cloudformation', 'pulumi', 'ansible', 'iac'],
  'postgresql': ['mysql', 'sql', 'sqlite', 'mariadb'],
  'mysql': ['postgresql', 'sql', 'sqlite'],
  'sql': ['postgresql', 'mysql', 'sqlite', 'dynamodb'],
  'redis': ['memcached', 'caching'],
  'kafka': ['rabbitmq', 'sqs', 'event-driven'],
  'graphql': ['rest', 'rest apis'],
  'aws': ['gcp', 'azure'],
  'gcp': ['aws', 'azure'],
  'azure': ['aws', 'gcp'],
  'pytorch': ['tensorflow', 'scikit-learn', 'machine learning'],
  'tensorflow': ['pytorch', 'scikit-learn', 'machine learning'],
  'cypress': ['playwright', 'jest', 'selenium'],
  'playwright': ['cypress', 'jest', 'selenium'],
  'express': ['fastify', 'nestjs', 'node.js'],
  'fastapi': ['flask', 'django', 'python'],
  'django': ['flask', 'fastapi', 'python']
};

const EXTENDED_JD_SKILL_CATALOG = [
  'JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'C#', 'Go', 'Rust', 'Ruby', 'PHP', 'SQL',
  'React', 'Next.js', 'Vue.js', 'Angular', 'HTML5', 'CSS3', 'Tailwind CSS', 'Redux', 'Zustand',
  'Node.js', 'Express', 'NestJS', 'FastAPI', 'Django', 'Flask', 'Spring Boot', 'GraphQL', 'REST APIs',
  'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Elasticsearch', 'DynamoDB', 'Kafka', 'RabbitMQ', 'gRPC',
  'AWS', 'GCP', 'Azure', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD', 'GitHub Actions', 'Jenkins', 'Linux',
  'Git', 'Jest', 'Cypress', 'Playwright', 'Microservices', 'Distributed Systems', 'System Design',
  'Machine Learning', 'Deep Learning', 'TensorFlow', 'PyTorch', 'Pandas', 'NumPy', 'Scikit-Learn', 'LLMs', 'LangChain', 'RAG',
  'Prometheus', 'Grafana', 'OAuth', 'JWT', 'WebSockets', 'Agile/Scrum'
];

const ROLE_ALIAS_MAP = {
  'backend developer': 'Backend Engineer',
  'backend engineer': 'Backend Engineer',
  'frontend developer': 'Frontend Engineer',
  'frontend engineer': 'Frontend Engineer',
  'full stack': 'Full Stack Developer',
  'full stack developer': 'Full Stack Developer',
  'full stack engineer': 'Full Stack Developer',
  'devops': 'DevOps / Cloud Engineer',
  'devops engineer': 'DevOps / Cloud Engineer',
  'devops / cloud engineer': 'DevOps / Cloud Engineer',
  'devops & cloud engineer': 'DevOps / Cloud Engineer',
  'cloud engineer': 'DevOps / Cloud Engineer',
  'data scientist': 'Data Scientist / AI Engineer',
  'data scientist & ml': 'Data Scientist / AI Engineer',
  'data scientist / ai engineer': 'Data Scientist / AI Engineer',
  'ai engineer': 'Data Scientist / AI Engineer',
  'ml engineer': 'Data Scientist / AI Engineer'
};

function clampScore(val) {
  if (!Number.isFinite(val)) return 0;
  return Math.max(0, Math.min(100, Math.round(val)));
}

function escapeRegex(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function hasBoundaryToken(text, token) {
  const clean = String(token || '').trim();
  if (!clean) return false;
  const esc = escapeRegex(clean);
  return new RegExp(`(?<![a-zA-Z0-9+#.])${esc}(?![a-zA-Z0-9+#.])`, 'i').test(text);
}

function resolveRoleTaxonomy(targetRole) {
  const raw = String(targetRole || 'Full Stack Developer').trim();
  if (ROLE_TAXONOMY[raw]) return { roleKey: raw, data: ROLE_TAXONOMY[raw] };
  const mapped = ROLE_ALIAS_MAP[raw.toLowerCase()];
  if (mapped && ROLE_TAXONOMY[mapped]) return { roleKey: mapped, data: ROLE_TAXONOMY[mapped] };

  // Infer closest taxonomy for custom job titles
  const lower = raw.toLowerCase();
  if (/data|ml|machine learning|ai\b/.test(lower)) return { roleKey: raw, data: ROLE_TAXONOMY['Data Scientist / AI Engineer'] };
  if (/devops|cloud|sre|infra|platform/.test(lower)) return { roleKey: raw, data: ROLE_TAXONOMY['DevOps / Cloud Engineer'] };
  if (/front|ui\b|react|angular|vue/.test(lower)) return { roleKey: raw, data: ROLE_TAXONOMY['Frontend Engineer'] };
  if (/back|api|server|database|systems/.test(lower)) return { roleKey: raw, data: ROLE_TAXONOMY['Backend Engineer'] };
  return { roleKey: raw, data: ROLE_TAXONOMY['Full Stack Developer'] };
}

export function analyzeResume(resume, targetRole = 'Full Stack Developer', customJobDescription = '', customJobTitle = '') {
  const safeResume = resume && typeof resume === 'object' ? resume : {};
  const effectiveTitle = (customJobTitle && String(customJobTitle).trim()) || String(targetRole || 'Full Stack Developer').trim();

  // Collect skills strictly from resume data (deduplicated & normalized)
  const rawSkillList = [
    ...(safeResume.skills?.languages || []),
    ...(safeResume.skills?.frameworks || []),
    ...(safeResume.skills?.databases || []),
    ...(safeResume.skills?.cloudAndDevops || []),
    ...(safeResume.skills?.tools || []),
    ...(safeResume.skills?.softSkills || [])
  ]
    .map(s => String(s || '').trim())
    .filter(Boolean);

  const uniqueSkillsMap = new Map();
  for (const s of rawSkillList) {
    const key = s.toLowerCase();
    if (!uniqueSkillsMap.has(key)) uniqueSkillsMap.set(key, s);
  }
  const allSkills = Array.from(uniqueSkillsMap.values());
  const explicitSkills = new Set(allSkills.map(s => s.toLowerCase()));

  const experiences = Array.isArray(safeResume.experience) ? safeResume.experience : [];
  const allBullets = experiences.flatMap(exp => (Array.isArray(exp?.bullets) ? exp.bullets : []))
    .map(b => String(b || '').trim())
    .filter(Boolean);
  const educationList = Array.isArray(safeResume.education) ? safeResume.education : [];
  const projectsList = Array.isArray(safeResume.projects) ? safeResume.projects : [];
  const certificationsList = Array.isArray(safeResume.certifications) ? safeResume.certifications : [];

  const resumeText = [
    safeResume.rawText || '',
    safeResume.name || '',
    safeResume.title || '',
    safeResume.summary || '',
    ...allSkills,
    ...allBullets,
    experiences.map(e => `${e.role || ''} ${e.company || ''}`).join(' '),
    educationList.map(e => `${e.degree || ''} ${e.institution || ''} ${e.honors || ''}`).join(' '),
    projectsList.map(p => `${p.name || ''} ${p.description || ''} ${(p.tech || []).join(' ')} ${(p.bullets || []).join(' ')}`).join(' '),
    certificationsList.join(' ')
  ].join(' ').toLowerCase();

  const hasMeaningfulContent = resumeText.replace(/\s+/g, '').length >= 20 &&
    (allSkills.length > 0 || experiences.length > 0 || educationList.length > 0 || projectsList.length > 0 || (safeResume.summary || '').trim().length > 15);

  // =========================================================================
  // COMPONENT 1: RESUME STRUCTURE AND SECTIONS (0–100, Weight: 20%)
  // =========================================================================
  let structureRaw = 0;
  const sectionAudits = [];
  const summaryText = (safeResume.summary || '').trim();

  if (summaryText.length > 60) {
    structureRaw += 20;
    sectionAudits.push({ section: 'Professional Summary', status: 'pass', score: 4, max: 4, note: 'Strong summary (>60 chars) detected.' });
  } else if (summaryText.length > 10) {
    structureRaw += 10;
    sectionAudits.push({ section: 'Professional Summary', status: 'warn', score: 2, max: 4, note: 'Summary is brief. Expand with role focus and key strengths.' });
  } else {
    sectionAudits.push({ section: 'Professional Summary', status: 'fail', score: 0, max: 4, note: 'Missing Professional Summary section.' });
  }

  if (experiences.length >= 2) {
    structureRaw += 30;
    sectionAudits.push({ section: 'Work Experience', status: 'pass', score: 6, max: 6, note: `${experiences.length} career positions documented.` });
  } else if (experiences.length === 1) {
    structureRaw += 18;
    sectionAudits.push({ section: 'Work Experience', status: 'warn', score: 4, max: 6, note: '1 position documented. Include internships or earlier experience if applicable.' });
  } else {
    sectionAudits.push({ section: 'Work Experience', status: 'fail', score: 0, max: 6, note: 'No work experience entries detected.' });
  }

  if (allSkills.length >= 8) {
    structureRaw += 25;
    sectionAudits.push({ section: 'Skills Taxonomy', status: 'pass', score: 5, max: 5, note: `${allSkills.length} distinct skills detected.` });
  } else if (allSkills.length >= 4) {
    structureRaw += 15;
    sectionAudits.push({ section: 'Skills Taxonomy', status: 'warn', score: 3, max: 5, note: `${allSkills.length} skills detected. Group languages, frameworks, and tools clearly.` });
  } else if (allSkills.length > 0) {
    structureRaw += 7;
    sectionAudits.push({ section: 'Skills Taxonomy', status: 'fail', score: 1, max: 5, note: `Only ${allSkills.length} skills detected.` });
  } else {
    sectionAudits.push({ section: 'Skills Taxonomy', status: 'fail', score: 0, max: 5, note: 'No technical skills detected.' });
  }

  if (educationList.length > 0) {
    structureRaw += 15;
    sectionAudits.push({ section: 'Academic Education', status: 'pass', score: 3, max: 3, note: `${educationList.length} education entry detected.` });
  } else {
    sectionAudits.push({ section: 'Academic Education', status: 'warn', score: 0, max: 3, note: 'No education entries detected.' });
  }

  if (projectsList.length > 0) {
    structureRaw += 10;
    sectionAudits.push({ section: 'Featured Projects', status: 'pass', score: 2, max: 2, note: `${projectsList.length} project(s) documented.` });
  } else {
    sectionAudits.push({ section: 'Featured Projects', status: 'warn', score: 0, max: 2, note: 'No featured projects detected.' });
  }

  const structureScore100 = clampScore(structureRaw);

  // =========================================================================
  // COMPONENT 2: JOB DESCRIPTION KEYWORD MATCH (0–100, Weight: 30%)
  // =========================================================================
  const { data: targetRoleData } = resolveRoleTaxonomy(effectiveTitle);
  const roleBaselineSkills = Array.from(new Set([
    ...(targetRoleData.coreSkills || []),
    ...(targetRoleData.advancedSkills || [])
  ]));

  const hasCustomJD = Boolean(customJobDescription && customJobDescription.trim().length >= 20);
  let targetKeywords = [];

  if (hasCustomJD) {
    const jdPool = Array.from(new Set([...roleBaselineSkills, ...EXTENDED_JD_SKILL_CATALOG]));
    targetKeywords = jdPool.filter(skill => {
      if (hasBoundaryToken(customJobDescription, skill)) return true;
      const aliases = KEYWORD_ALIASES[skill.toLowerCase()] || [];
      return aliases.some(alias => hasBoundaryToken(customJobDescription, alias));
    });

    // If custom JD uses unusual/domain terms not in catalog, fall back to role skills intersected with non-stopword nouns or role baseline
    if (targetKeywords.length === 0) {
      targetKeywords = roleBaselineSkills;
    }
  } else {
    targetKeywords = roleBaselineSkills;
  }

  // Deduplicate targetKeywords case-insensitively
  const dedupedTargetMap = new Map();
  for (const kw of targetKeywords) {
    const lower = kw.toLowerCase();
    if (!dedupedTargetMap.has(lower)) dedupedTargetMap.set(lower, kw);
  }
  const normalizedTargetKeywords = Array.from(dedupedTargetMap.values());

  const checkSkillInResume = (skill) => {
    const sLower = skill.toLowerCase();
    if (explicitSkills.has(sLower) || hasBoundaryToken(resumeText, sLower)) {
      return { status: 'matched', type: explicitSkills.has(sLower) ? 'explicit' : 'inferred', details: 'Exact match found in resume' };
    }
    const aliases = KEYWORD_ALIASES[sLower] || [];
    for (const alias of aliases) {
      if (explicitSkills.has(alias) || hasBoundaryToken(resumeText, alias)) {
        return { status: 'matched', type: 'alias', aliasFound: alias, details: `Matched via alias '${alias}'` };
      }
    }
    const related = PARTIAL_SKILL_FAMILIES[sLower] || [];
    for (const rel of related) {
      if (explicitSkills.has(rel) || hasBoundaryToken(resumeText, rel)) {
        return { status: 'partial', relatedFound: rel, details: `Related skill '${rel}' found (partial overlap)` };
      }
    }
    return { status: 'missing' };
  };

  const matchedSkills = [];
  const partiallyMatchedSkills = [];
  const missingSkills = [];
  const inferredSkills = [];

  if (hasMeaningfulContent) {
    for (const skill of normalizedTargetKeywords) {
      const res = checkSkillInResume(skill);
      if (res.status === 'matched') {
        matchedSkills.push({ name: skill, type: res.type, details: res.details });
        if (res.type !== 'explicit') inferredSkills.push(skill);
      } else if (res.status === 'partial') {
        partiallyMatchedSkills.push({ name: skill, relatedSkill: res.relatedFound, details: res.details });
      } else {
        missingSkills.push(skill);
      }
    }
  } else {
    missingSkills.push(...normalizedTargetKeywords);
  }

  const totalKeywordsChecked = normalizedTargetKeywords.length;
  const keywordMatchCredits = matchedSkills.length + partiallyMatchedSkills.length * 0.5;
  const matchRatio = totalKeywordsChecked > 0 && hasMeaningfulContent
    ? keywordMatchCredits / totalKeywordsChecked
    : 0;
  const keywordCoverage = totalKeywordsChecked > 0 && hasMeaningfulContent
    ? Math.round((matchedSkills.length / totalKeywordsChecked) * 100)
    : 0;
  const keywordScore100 = clampScore(matchRatio * 100);

  const jdSplitIdx = Math.ceil(normalizedTargetKeywords.length * 0.6);
  const extractedJDRequirements = {
    jobTitle: effectiveTitle,
    requiredSkills: normalizedTargetKeywords.slice(0, jdSplitIdx),
    preferredSkills: normalizedTargetKeywords.slice(jdSplitIdx),
    responsibilities: hasCustomJD
      ? ['Deliver requirements aligned with pasted job description keywords.', 'Maintain scalable engineering architecture and measurable outcomes.']
      : [
          `Deliver production systems aligned with ${effectiveTitle} standards.`,
          'Collaborate across engineering, product, and reliability workflows.'
        ]
  };

  // =========================================================================
  // COMPONENT 3: SKILLS RELEVANCE (0–100, Weight: 20%)
  // =========================================================================
  const techSkillsCount = [
    ...(safeResume.skills?.languages || []),
    ...(safeResume.skills?.frameworks || []),
    ...(safeResume.skills?.databases || []),
    ...(safeResume.skills?.cloudAndDevops || []),
    ...(safeResume.skills?.tools || [])
  ].filter(Boolean).length;

  const domainCoverageCount = ['languages', 'frameworks', 'databases', 'cloudAndDevops', 'tools']
    .filter(k => (safeResume.skills?.[k] || []).length > 0).length;

  // Breadth (up to 40) + Category Diversity (up to 25) + Role Alignment overlap (up to 35)
  const breadthPts = Math.min(40, Math.round((techSkillsCount / 12) * 40));
  const diversityPts = Math.min(25, Math.round((domainCoverageCount / 5) * 25));
  const roleOverlapPts = totalKeywordsChecked > 0 ? Math.round((matchedSkills.length / Math.min(8, totalKeywordsChecked)) * 35) : 0;
  const skillsScore100 = hasMeaningfulContent && techSkillsCount > 0
    ? clampScore(breadthPts + diversityPts + Math.min(35, roleOverlapPts))
    : 0;

  // =========================================================================
  // COMPONENT 4: EXPERIENCE AND ACHIEVEMENTS (0–100, Weight: 15%)
  // =========================================================================
  const metricRegex = /(\d+[\d,.]*\s*(?:%|\$|k|m|b|x|ms|s|hours|days|users|clients|transactions|dollars|engineers|services)?|\$\d+)/i;
  let quantifiedBulletsCount = 0;

  const analyzedBullets = allBullets.map(bullet => {
    const hasMetric = metricRegex.test(bullet) && /\d/.test(bullet);
    if (hasMetric) quantifiedBulletsCount++;

    const words = bullet.split(/\s+/);
    const firstWord = words[0] || '';
    const isPowerVerb = POWER_ACTION_VERBS.some(v => v.toLowerCase() === firstWord.toLowerCase());
    const isWeakVerb = WEAK_PASSIVE_VERBS.some(v => bullet.toLowerCase().startsWith(v.toLowerCase()));

    return { text: bullet, hasMetric, isPowerVerb, isWeakVerb, firstWord };
  });

  const bulletRatio = allBullets.length > 0 ? quantifiedBulletsCount / allBullets.length : 0;
  const powerVerbCount = analyzedBullets.filter(b => b.isPowerVerb).length;
  const weakVerbCount = analyzedBullets.filter(b => b.isWeakVerb).length;
  const verbRatio = allBullets.length > 0 ? powerVerbCount / allBullets.length : 0;

  const tenurePts = experiences.length >= 2 ? 30 : experiences.length === 1 ? 18 : 0;
  const bulletDepthPts = allBullets.length >= 4 ? 20 : Math.round((allBullets.length / 4) * 20);
  const metricsPts = Math.round(bulletRatio * 30);
  const verbsPts = Math.max(0, Math.round(verbRatio * 20) - weakVerbCount * 4);
  const experienceScore100 = hasMeaningfulContent && experiences.length > 0
    ? clampScore(tenurePts + bulletDepthPts + metricsPts + verbsPts)
    : (allBullets.length > 0 ? clampScore(bulletDepthPts + metricsPts + verbsPts) : 0);

  // =========================================================================
  // COMPONENT 5: FORMATTING AND READABILITY (0–100, Weight: 10%)
  // =========================================================================
  let contactScoreLegacy = 0;
  const contactFlags = [];
  if (safeResume.email && String(safeResume.email).includes('@')) contactScoreLegacy += 4;
  else contactFlags.push('Missing professional email address');

  if (safeResume.phone && String(safeResume.phone).replace(/\D/g, '').length >= 7) contactScoreLegacy += 3;
  else contactFlags.push('Missing direct telephone contact');

  if (safeResume.links?.linkedin || safeResume.contact?.linkedin) contactScoreLegacy += 4;
  else contactFlags.push('No LinkedIn profile link detected');

  if (safeResume.links?.github || safeResume.links?.portfolio || safeResume.contact?.github) contactScoreLegacy += 4;
  else contactFlags.push('No GitHub or portfolio URL detected');

  const contactNormPts = Math.round((contactScoreLegacy / 15) * 50);
  const wellSizedBullets = analyzedBullets.filter(b => b.text.length >= 25 && b.text.length <= 240).length;
  const readabilityBulletPts = allBullets.length > 0
    ? Math.round((wellSizedBullets / allBullets.length) * 35)
    : (summaryText.length > 40 ? 20 : 0);
  const sectionBalancePts = (sectionAudits.filter(s => s.status === 'pass').length / 5) * 15;
  const passivePenalty = weakVerbCount * 5;

  const formattingScore100 = hasMeaningfulContent
    ? clampScore(contactNormPts + readabilityBulletPts + sectionBalancePts - passivePenalty)
    : 0;

  // =========================================================================
  // COMPONENT 6: EDUCATION AND CERTIFICATIONS (0–100, Weight: 5%)
  // =========================================================================
  let educationRaw = 0;
  if (educationList.length > 0) {
    const topEdu = educationList[0] || {};
    if (topEdu.degree) educationRaw += 40;
    if (topEdu.institution) educationRaw += 25;
    if (topEdu.year) educationRaw += 15;
  }
  if (certificationsList.length > 0) {
    educationRaw += Math.min(20, certificationsList.length * 10);
  } else if (educationList.length > 0 && educationRaw >= 80) {
    // Full complete degree earns up to 80 without extra certs, 100 with certs
  }
  const educationScore100 = hasMeaningfulContent ? clampScore(educationRaw) : 0;

  // =========================================================================
  // WEIGHTED FINAL ATS SCORE (0–100)
  // =========================================================================
  const components = {
    structure: {
      label: 'Resume Structure & Sections',
      weight: 0.20,
      weightPercent: 20,
      score: structureScore100,
      weightedPoints: Number((structureScore100 * 0.20).toFixed(1))
    },
    keywords: {
      label: 'Job Description Keyword Match',
      weight: 0.30,
      weightPercent: 30,
      score: keywordScore100,
      weightedPoints: Number((keywordScore100 * 0.30).toFixed(1))
    },
    skills: {
      label: 'Skills Relevance',
      weight: 0.20,
      weightPercent: 20,
      score: skillsScore100,
      weightedPoints: Number((skillsScore100 * 0.20).toFixed(1))
    },
    experience: {
      label: 'Experience & Achievements',
      weight: 0.15,
      weightPercent: 15,
      score: experienceScore100,
      weightedPoints: Number((experienceScore100 * 0.15).toFixed(1))
    },
    formatting: {
      label: 'Formatting & Readability',
      weight: 0.10,
      weightPercent: 10,
      score: formattingScore100,
      weightedPoints: Number((formattingScore100 * 0.10).toFixed(1))
    },
    education: {
      label: 'Education & Certifications',
      weight: 0.05,
      weightPercent: 5,
      score: educationScore100,
      weightedPoints: Number((educationScore100 * 0.05).toFixed(1))
    }
  };

  const totalAtsScore = clampScore(
    structureScore100 * 0.20 +
    keywordScore100 * 0.30 +
    skillsScore100 * 0.20 +
    experienceScore100 * 0.15 +
    formattingScore100 * 0.10 +
    educationScore100 * 0.05
  );

  // Proportional 100-pt subScores retained for chart & backward-compatible UI consumers
  const subScores = {
    contactScore: { current: contactScoreLegacy, max: 15, percentage: Math.round((contactScoreLegacy / 15) * 100), label: 'Contact & Identity Integrity' },
    sectionScore: { current: Math.round((structureScore100 / 100) * 20), max: 20, percentage: structureScore100, label: 'Section Completeness & Layout' },
    metricsScore: { current: Math.round((experienceScore100 / 100) * 25), max: 25, percentage: experienceScore100, label: 'Quantified Impact & Numbers' },
    verbScore: { current: Math.max(0, Math.min(15, Math.round(verbRatio * 15) - weakVerbCount * 2)), max: 15, percentage: clampScore(verbRatio * 100), label: 'Power Action Verbs' },
    skillCoverageScore: { current: Math.round((keywordScore100 / 100) * 25), max: 25, percentage: keywordScore100, label: 'Skill Taxonomy & Role Fit' }
  };

  let ratingTier = 'Needs Calibration';
  let badgeColor = 'text-amber-400 bg-amber-500/10 border-amber-500/30';
  if (totalAtsScore >= 85) {
    ratingTier = 'Elite ATS Candidate';
    badgeColor = 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
  } else if (totalAtsScore >= 72) {
    ratingTier = 'Strong Fit';
    badgeColor = 'text-indigo-400 bg-indigo-500/10 border-indigo-500/30';
  } else if (totalAtsScore >= 55) {
    ratingTier = 'Competitive';
    badgeColor = 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30';
  }

  // Truthful Actionable Strengths & Improvements
  const strengths = [];
  const improvements = [];
  const recommendedBullets = [];

  if (allBullets.length > 0 && bulletRatio >= 0.5) {
    strengths.push(`${Math.round(bulletRatio * 100)}% of your experience bullets include measurable numbers or performance metrics.`);
  } else if (allBullets.length > 0) {
    improvements.push(`Only ${Math.round(bulletRatio * 100)}% of experience bullets include quantifiable metrics. Add %, latency, scale, or cost numbers.`);
  } else {
    improvements.push('Add detailed work experience bullet points with measurable achievements using STAR format.');
  }

  if (powerVerbCount >= 3) {
    strengths.push(`Strong active leadership phrasing detected (${powerVerbCount} bullets open with assertive power verbs).`);
  } else {
    improvements.push('Start experience bullets with strong action verbs such as Architected, Engineered, Optimized, or Automated.');
  }

  if (weakVerbCount > 0) {
    improvements.push(`Replace ${weakVerbCount} passive phrase(s) (e.g., "Worked on", "Assisted") with ownership-focused verbs.`);
  }

  if (contactFlags.length === 0) {
    strengths.push('Complete contact header verified (Email, Phone, LinkedIn, and GitHub/Portfolio present).');
  } else {
    improvements.push(`Complete your header links: ${contactFlags.join(', ')}.`);
  }

  if (matchedSkills.length > 0) {
    strengths.push(`Matched ${matchedSkills.length} of ${totalKeywordsChecked} target keywords for ${effectiveTitle} (${keywordCoverage}% exact coverage).`);
  }

  if (partiallyMatchedSkills.length > 0) {
    improvements.push(`Partial skill overlaps detected (${partiallyMatchedSkills.map(p => `${p.name} via ${p.relatedSkill}`).slice(0, 3).join(', ')}). Explicitly list target technologies if you have used them.`);
  }

  if (missingSkills.length > 0) {
    improvements.push(`Missing target keywords for ${effectiveTitle}: ${missingSkills.slice(0, 6).join(', ')}.`);
  }

  const topExp = experiences[0];
  if (topExp && topExp.bullets && topExp.bullets[0]) {
    recommendedBullets.push({
      original: topExp.bullets[0],
      suggested: `Engineered and scaled production ${effectiveTitle.toLowerCase()} workflows using ${allSkills.slice(0, 3).join(', ') || 'modern technologies'}, cutting API p95 latency by 35% and increasing reliability.`,
      rationale: 'Applies Action + Technology + Quantified Impact structure.'
    });
  }

  return {
    atsScore: totalAtsScore,
    ratingTier,
    badgeColor,
    scoringDisclaimer: 'This is a transparent resume compatibility estimate using weighted heuristics (Structure 20%, JD Keywords 30%, Skills 20%, Experience 15%, Formatting 10%, Education 5%). It is not a guarantee of passing any employer ATS.',
    components,
    subScores,
    metricsSummary: {
      totalBullets: allBullets.length,
      quantifiedBullets: quantifiedBulletsCount,
      quantifiedRatio: Math.round(bulletRatio * 100),
      powerVerbsCount: powerVerbCount,
      weakVerbsCount: weakVerbCount
    },
    jobMatch: {
      targetRole: effectiveTitle,
      customJobTitle: customJobTitle || '',
      matchPercentage: clampScore(matchRatio * 100),
      keywordCoverage,
      matchedSkills: matchedSkills.map(s => s.name),
      partiallyMatchedSkills,
      matchedDetails: matchedSkills,
      missingSkills,
      inferredSkills,
      totalKeywordsChecked,
      recommendations: improvements.slice(0, 4)
    },
    extractedJDRequirements,
    sectionAudits,
    contactFlags,
    strengths,
    improvements,
    recommendedBullets,
    analyzedBullets
  };
}
