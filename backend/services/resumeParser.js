import pdf from 'pdf-parse/lib/pdf-parse.js';
import mammoth from 'mammoth';

export async function parseResumeFile(buffer, mimetype, filename) {
  if (!Buffer.isBuffer(buffer) || buffer.length === 0) {
    throw new Error('The uploaded file is empty.');
  }

  const safeFilename = String(filename || '').toLowerCase();
  const safeMimetype = String(mimetype || '').toLowerCase();
  let text = '';

  if (safeMimetype === 'application/pdf' || safeFilename.endsWith('.pdf')) {
    try {
      // Pass pure Uint8Array so pdf.js v1.10 works reliably on Node.js 22/24+
      const data = await pdf(new Uint8Array(buffer));
      text = data?.text || '';
    } catch (err) {
      if (/password|encrypted/i.test(err?.message || '')) {
        throw new Error('This PDF is password-protected or encrypted. Please remove the password and re-upload.');
      }
      throw new Error(`Failed to read PDF document: ${err?.message || 'File may be corrupted or malformed.'}`);
    }
  } else if (
    safeMimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    safeFilename.endsWith('.docx')
  ) {
    try {
      const data = await mammoth.extractRawText({ buffer });
      text = data?.value || '';
    } catch (err) {
      throw new Error(`Failed to read Word document (.docx): ${err?.message || 'File may be corrupted or malformed.'}`);
    }
  } else if (safeMimetype.startsWith('text/') || safeFilename.endsWith('.txt')) {
    text = buffer.toString('utf-8');
  } else {
    throw new Error('Unsupported resume file type. Please upload a PDF, DOCX, or TXT file.');
  }

  const cleanedText = normalizeResumeText(text);
  if (!cleanedText || cleanedText.replace(/\s+/g, '').length < 15) {
    throw new Error('No readable text was found in the uploaded resume. If this is a scanned image PDF, please upload a text-based PDF, DOCX, or TXT file.');
  }

  return extractResumeStructure(cleanedText);
}

/**
 * Normalize whitespace, strip non-printable control characters & PDF page markers
 */
export function normalizeResumeText(raw) {
  return String(raw || '')
    .replace(/\u00A0/g, ' ')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/\r\n?/g, '\n')
    .replace(/^page\s+\d+(?:\s+of\s+\d+)?$/gim, '')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

// ─── regex constants ─────────────────────────────────────────────────────────
const EMAIL_RE = /([a-zA-Z0-9._+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,})/;
const PHONE_RE = /(\+?[\d][\d\s\-()+.]{6,}\d)/;
const LINKEDIN_RE = /((?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/[a-zA-Z0-9_\-]+)/i;
const GITHUB_RE = /((?:https?:\/\/)?(?:www\.)?github\.com\/[a-zA-Z0-9_\-]+)/i;
const DATE_RANGE_RE = /(?:(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+)?\d{4}\s*[-\u2013\u2014]\s*(?:(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+)?\d{4}|(?:(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+)?\d{4}\s*[-\u2013\u2014]\s*(?:present|current|now|ongoing)/i;
const YEAR_RE = /\b(19|20)\d{2}\b/;
const METRIC_RE = /(\d+[\d,.]*\s*(?:%|\$|k|m|b|x|ms|s|hours|days|users|clients|transactions|dollars|engineers|services)?|\$\d+)/i;

// ─── section header detection ─────────────────────────────────────────────────
const SECTION_MAP = {
  summary: /^(summary|professional\s*summary|profile|about\s*me|objective|career\s*objective|overview|professional\s*profile)\s*:?\s*$/i,
  experience: /^(experience|work\s*experience|employment|professional\s*experience|work\s*history|career\s*history|internship|internships|employment\s*history)\s*:?\s*$/i,
  education: /^(education|academic|academics|qualification|educational\s*background|academic\s*background)\s*:?\s*$/i,
  skills: /^(skills|technical\s*skills|core\s*competencies|competencies|technologies|tools\s*(?:&|and)\s*technologies|key\s*skills|skill\s*set|tech\s*stack|expertise|technical\s*expertise)\s*:?\s*$/i,
  projects: /^(projects?|personal\s*projects?|academic\s*projects?|key\s*projects?|notable\s*projects?|selected\s*projects?)\s*:?\s*$/i,
  certifications: /^(certifications?|certificates?|awards?|achievements?|licenses?|honours?|honors?)\s*:?\s*$/i
};

function getSectionType(line) {
  const t = line.trim();
  if (t.length > 65) return null;
  for (const [k, re] of Object.entries(SECTION_MAP)) {
    if (re.test(t)) return k;
  }
  return null;
}

function isBullet(line) {
  return /^[\u2022\u2023\u25E6\u2043\u2219\u00b7\u25AA\u2014\-\*]\s+/.test(line) || /^\d+\.\s+/.test(line);
}

function cleanBullet(line) {
  return line
    .replace(/^[\u2022\u2023\u25E6\u2043\u2219\u00b7\u25AA\u2014\-\*]\s*/, '')
    .replace(/^\d+\.\s*/, '')
    .trim();
}

// ─── skills dictionary ────────────────────────────────────────────────────────
const SKILL_CATS = {
  languages: ['JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'C#', 'Go', 'Rust', 'PHP', 'Ruby', 'Swift', 'Kotlin', 'Scala', 'MATLAB', 'Dart', 'Bash', 'Shell', 'Perl', 'Elixir', 'Haskell', 'SQL'],
  frameworks: ['React', 'Next.js', 'Vue', 'Vue.js', 'Angular', 'Svelte', 'Node.js', 'Express', 'Django', 'Flask', 'FastAPI', 'Spring Boot', 'Spring', 'Laravel', 'Ruby on Rails', 'Rails', 'ASP.NET', 'NestJS', 'Fastify', 'Gin', 'Fiber', 'Redux', 'Zustand', 'Tailwind CSS', 'Tailwind', 'Bootstrap', 'Material UI', 'Sass', 'jQuery', 'HTML5', 'CSS3'],
  databases: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'SQLite', 'DynamoDB', 'Elasticsearch', 'Cassandra', 'CouchDB', 'MariaDB', 'Oracle', 'Firestore', 'Supabase', 'PlanetScale'],
  cloudAndDevops: ['AWS', 'GCP', 'Azure', 'Docker', 'Kubernetes', 'K8s', 'CI/CD', 'Terraform', 'Linux', 'Ansible', 'Helm', 'Jenkins', 'GitHub Actions', 'GitLab CI', 'CircleCI', 'ArgoCD', 'Prometheus', 'Grafana', 'Nginx', 'Apache'],
  tools: ['Git', 'GitHub', 'GitLab', 'Jest', 'Mocha', 'Chai', 'Cypress', 'Playwright', 'Postman', 'Figma', 'Jira', 'Kafka', 'RabbitMQ', 'gRPC', 'WebSockets', 'OAuth', 'JWT', 'GraphQL', 'REST', 'REST APIs', 'OpenAPI', 'Swagger', 'Microservices', 'Machine Learning', 'Deep Learning', 'TensorFlow', 'PyTorch', 'Pandas', 'NumPy', 'Scikit-Learn', 'OpenCV', 'LangChain', 'Vite', 'Webpack'],
  softSkills: ['Problem Solving', 'Communication', 'Teamwork', 'Agile', 'Scrum', 'Leadership', 'Mentorship', 'Cross-Functional Collaboration', 'Project Management', 'System Architecture', 'Code Review']
};

const KNOWN_SKILLS = Array.from(new Set(Object.values(SKILL_CATS).flat()));

function matchSkillBoundary(text, skill) {
  const esc = skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // Prevent partial word matches (e.g. "Java" inside "JavaScript" or "Go" inside "Google")
  return new RegExp(`(?<![a-zA-Z0-9+#.])${esc}(?![a-zA-Z0-9+#.])`, 'i').test(text);
}

function detectSkills(text) {
  const found = [];
  for (const skill of KNOWN_SKILLS) {
    if (matchSkillBoundary(text, skill)) {
      found.push(skill);
    }
  }

  // Handle single-letter C / R carefully only when delimited cleanly (e.g. "C,", "C/", "C++", "C & C++")
  if (/(?:^|[\s,\/|•])C(?=[\s,\/|•]|$)/.test(text) && !found.includes('C')) {
    found.push('C');
  }
  if (/(?:^|[\s,\/|•])R(?=[\s,\/|•]|$)/.test(text) && /\b(?:python|statistics|matlab|data|pandas|analytics)\b/i.test(text) && !found.includes('R')) {
    found.push('R');
  }

  const cat = {
    languages: [],
    frameworks: [],
    databases: [],
    cloudAndDevops: [],
    tools: [],
    softSkills: []
  };

  for (const s of found) {
    let placed = false;
    for (const [k, list] of Object.entries(SKILL_CATS)) {
      if (list.some(x => x.toLowerCase() === s.toLowerCase())) {
        if (!cat[k].includes(s)) cat[k].push(s);
        placed = true;
        break;
      }
    }
    if (!placed && (s === 'C' || s === 'R')) {
      if (!cat.languages.includes(s)) cat.languages.push(s);
    } else if (!placed && !cat.tools.includes(s)) {
      cat.tools.push(s);
    }
  }
  return { found, cat };
}

// ─── section segmenter ────────────────────────────────────────────────────────
function segmentSections(lines) {
  const sections = { header: [] };
  let cur = 'header';
  for (const line of lines) {
    const t = getSectionType(line);
    if (t) {
      cur = t;
      if (!sections[cur]) sections[cur] = [];
    } else {
      if (!sections[cur]) sections[cur] = [];
      sections[cur].push(line);
    }
  }
  return sections;
}

// ─── experience parser ────────────────────────────────────────────────────────
function parseExperience(lines) {
  if (!lines || lines.length === 0) return [];

  const blocks = [];
  let cur = null;

  for (let i = 0; i < lines.length; i++) {
    const t = lines[i].trim();
    if (!t) continue;

    const hasDate = DATE_RANGE_RE.test(t);

    if (hasDate && t.length < 150) {
      if (cur) blocks.push(cur);

      const datePart = t.match(DATE_RANGE_RE)?.[0] || '';
      const rest = t.replace(DATE_RANGE_RE, '').replace(/[|,\s\-\u2013\u2014]+$/, '').replace(/^[|,\s\-\u2013\u2014]+/, '').trim();

      let role = '', company = '', location = '';

      if (rest.includes('|')) {
        const parts = rest.split('|').map(p => p.trim()).filter(Boolean);
        role = parts[0] || '';
        company = parts[1] || '';
        location = parts[2] || '';
      } else if (/\bat\b/i.test(rest)) {
        const m = rest.match(/^(.+?)\s+at\s+(.+)$/i);
        role = m ? m[1].trim() : rest;
        company = m ? m[2].trim() : '';
      } else if (rest.length > 0) {
        role = rest;
        const nextLine = lines[i + 1]?.trim() || '';
        if (nextLine && !isBullet(nextLine) && !DATE_RANGE_RE.test(nextLine) && !getSectionType(nextLine) && nextLine.length < 100) {
          company = nextLine;
          i++;
        }
      } else {
        if (cur && cur.bullets.length === 0 && cur.role && !cur.company) {
          cur.period = datePart;
          continue;
        }
        const prevLine = i > 0 ? lines[i - 1].trim() : '';
        if (prevLine && !isBullet(prevLine) && !getSectionType(prevLine)) {
          role = prevLine;
          if (cur && cur.bullets.length > 0 && cur.bullets[cur.bullets.length - 1] === prevLine) {
            cur.bullets.pop();
          }
        }
        const nextLine = lines[i + 1]?.trim() || '';
        if (nextLine && !isBullet(nextLine) && !DATE_RANGE_RE.test(nextLine) && !getSectionType(nextLine) && nextLine.length < 100) {
          company = nextLine;
          i++;
        }
      }

      cur = {
        role: role || 'Software Engineer',
        company: company || '',
        location: location || '',
        period: datePart,
        bullets: []
      };
    } else if (cur && isBullet(t)) {
      cur.bullets.push(cleanBullet(t));
    } else if (cur) {
      if (!cur.company && cur.bullets.length === 0 && t.length < 100) {
        cur.company = t;
      } else if (!cur.location && cur.bullets.length === 0 && t.length < 80) {
        cur.location = t;
      } else if (t.length > 20) {
        cur.bullets.push(t);
      }
    } else if (!cur && !isBullet(t) && !getSectionType(t) && !DATE_RANGE_RE.test(t)) {
      cur = { role: t, company: '', location: '', period: '', bullets: [] };
    }
  }

  if (cur) blocks.push(cur);

  if (blocks.length === 0) {
    const bullets = lines
      .filter(l => isBullet(l.trim()))
      .map(l => cleanBullet(l.trim()))
      .filter(b => b.length > 10);
    if (bullets.length > 0) {
      return [{ role: 'Engineer', company: '', location: '', period: '', bullets: bullets.slice(0, 12) }];
    }
  }

  return blocks.filter(b => b.role || b.company || b.bullets.length > 0);
}

// ─── education parser ─────────────────────────────────────────────────────────
function parseEducation(lines) {
  if (!lines || lines.length === 0) return [];
  const blocks = [];
  let cur = null;

  for (const line of lines) {
    const t = line.trim();
    if (!t) continue;

    const yearM = t.match(YEAR_RE);
    const hasDate = DATE_RANGE_RE.test(t) || (yearM !== null);

    if (hasDate && t.length < 200) {
      if (cur) blocks.push(cur);
      const cleaned = t
        .replace(DATE_RANGE_RE, '')
        .replace(YEAR_RE, '')
        .replace(/[,\-\u2013\u2014|]+$/, '')
        .trim();
      const parts = cleaned.split(/[|\-\u2013\u2014,]+/).map(p => p.trim()).filter(Boolean);
      cur = {
        degree: parts[0] || '',
        institution: parts[1] || '',
        year: yearM ? yearM[0] : (t.match(DATE_RANGE_RE)?.[0] || ''),
        gpa: t.match(/(?:gpa|cgpa|grade)[:\s]*([0-9.]+)/i)?.[1] || ''
      };
    } else if (!cur && t.length > 2) {
      cur = { degree: t, institution: '', year: '', gpa: '' };
    } else if (cur && !cur.institution && t.length > 2 && !isBullet(t)) {
      cur.institution = t;
    } else if (cur && !cur.year && yearM) {
      cur.year = yearM[0];
    }
  }

  if (cur) blocks.push(cur);
  return blocks;
}

// ─── projects parser ──────────────────────────────────────────────────────────
function parseProjects(lines, foundSkills) {
  if (!lines || lines.length === 0) return [];
  const blocks = [];
  let cur = null;

  for (const line of lines) {
    const t = line.trim();
    if (!t) continue;

    const isHeader = !isBullet(t) && !DATE_RANGE_RE.test(t) && t.length < 100 && /^[A-Z0-9]/.test(t);

    if (isHeader && (!cur || cur.description || cur.bullets.length > 0)) {
      if (cur) blocks.push(cur);
      cur = { name: t, tech: [], description: '', bullets: [] };
    } else if (cur && isBullet(t)) {
      cur.bullets.push(cleanBullet(t));
    } else if (cur && !cur.description && t.length > 10) {
      cur.description = t;
    }
  }
  if (cur) blocks.push(cur);

  for (const p of blocks) {
    const txt = [p.name, p.description, ...(p.bullets || [])].join(' ');
    p.tech = foundSkills.filter(s => matchSkillBoundary(txt, s));
    if (!p.description && p.bullets.length > 0) p.description = p.bullets[0];
  }
  return blocks;
}

// ─── labeled skills section parser ───────────────────────────────────────────
function parseSkillsSection(lines, cat, foundSkills) {
  const labelRe = /^([A-Za-z &\/]+)\s*:\s*(.+)$/;
  for (const line of lines) {
    const t = line.trim();
    if (!t) continue;

    const labeled = t.match(labelRe);
    if (labeled) {
      const label = labeled[1].toLowerCase();
      const values = labeled[2].split(/[,|•\/]+/).map(v => v.trim()).filter(v => v.length > 0 && v.length < 50);
      for (const val of values) {
        if (!foundSkills.some(x => x.toLowerCase() === val.toLowerCase())) foundSkills.push(val);
        if (/lang|program/i.test(label)) { if (!cat.languages.includes(val)) cat.languages.push(val); }
        else if (/framework|library|frontend|backend|web/i.test(label)) { if (!cat.frameworks.includes(val)) cat.frameworks.push(val); }
        else if (/database|db|data\s*store/i.test(label)) { if (!cat.databases.includes(val)) cat.databases.push(val); }
        else if (/cloud|devops|infra|platform|deploy/i.test(label)) { if (!cat.cloudAndDevops.includes(val)) cat.cloudAndDevops.push(val); }
        else if (/soft|interpersonal|leadership/i.test(label)) { if (!cat.softSkills.includes(val)) cat.softSkills.push(val); }
        else { if (!cat.tools.includes(val)) cat.tools.push(val); }
      }
    } else {
      const cleaned = t.replace(/^[\u2022\u2023\u25E6\u2043\u2219\u00b7\-\*]\s*/, '');
      const tokens = cleaned.split(/[,|•\/]+/).map(v => v.trim()).filter(v => v.length > 1 && v.length < 45 && /^[A-Za-z]/.test(v));
      for (const tok of tokens) {
        if (!foundSkills.some(x => x.toLowerCase() === tok.toLowerCase())) {
          foundSkills.push(tok);
          let placed = false;
          for (const [k, list] of Object.entries(SKILL_CATS)) {
            if (list.some(x => x.toLowerCase() === tok.toLowerCase())) {
              if (!cat[k].includes(tok)) cat[k].push(tok);
              placed = true;
              break;
            }
          }
          if (!placed && !cat.tools.includes(tok)) cat.tools.push(tok);
        }
      }
    }
  }
}

// ─── main extractor ───────────────────────────────────────────────────────────
export function extractResumeStructure(rawInput) {
  const rawText = normalizeResumeText(rawInput);
  const lines = rawText.split(/\n/).map(l => l.trim()).filter(Boolean);

  // Contact
  const emailMatch = rawText.match(EMAIL_RE);
  const phoneMatch = rawText.match(PHONE_RE);
  const linkedinMatch = rawText.match(LINKEDIN_RE);
  const githubMatch = rawText.match(GITHUB_RE);

  // Name & Title from top non-contact lines
  const topLines = lines.slice(0, 10).filter(l =>
    !EMAIL_RE.test(l) &&
    !PHONE_RE.test(l) &&
    !LINKEDIN_RE.test(l) &&
    !GITHUB_RE.test(l) &&
    !/^https?:\/\//i.test(l) &&
    l.length > 1 &&
    !getSectionType(l)
  );
  const name = topLines[0] ? topLines[0].replace(/[|@•,]/g, '').trim() : 'Candidate';
  const title = topLines[1] && topLines[1].length < 100 ? topLines[1] : '';

  // Section segmentation
  const sections = segmentSections(lines);

  // Summary
  const summaryLines = sections.summary || [];
  const summary = summaryLines.join(' ').trim();

  // Skills — detect strictly from actual resume text & skills section
  const { found: foundSkills, cat: categorized } = detectSkills(rawText);
  if (sections.skills && sections.skills.length > 0) {
    parseSkillsSection(sections.skills, categorized, foundSkills);
  }

  // Experience
  let experience = parseExperience(sections.experience || []);
  if (experience.length === 0 && !sections.experience) {
    // Only scan outside known sections if no explicit Experience header was found
    experience = parseExperience(sections.header || []);
  }

  // Education
  const education = parseEducation(sections.education || []);

  // Projects
  const projects = parseProjects(sections.projects || [], foundSkills);

  // Certifications
  const certLines = sections.certifications || [];
  const certifications = certLines
    .map(l => cleanBullet(l))
    .filter(l => l.length > 3)
    .slice(0, 10);

  // Detected job titles & measurable achievements
  const detectedJobTitles = Array.from(
    new Set(
      [title, ...experience.map(e => e.role)]
        .map(t => String(t || '').trim())
        .filter(Boolean)
    )
  );

  const allBullets = experience.flatMap(e => e.bullets || []);
  const measurableAchievements = allBullets.filter(b => METRIC_RE.test(b) && /\d/.test(b));

  // Infer realistic targetRole if title mentions a known discipline
  const titleLower = (title || detectedJobTitles[0] || '').toLowerCase();
  let inferredTargetRole = 'Full Stack Developer';
  if (/data|machine learning|\bml\b|\bai\b/i.test(titleLower)) inferredTargetRole = 'Data Scientist / AI Engineer';
  else if (/devops|cloud|sre|platform|infrastructure/i.test(titleLower)) inferredTargetRole = 'DevOps / Cloud Engineer';
  else if (/frontend|front-end|ui engineer|react/i.test(titleLower)) inferredTargetRole = 'Frontend Engineer';
  else if (/backend|back-end|server|distributed/i.test(titleLower)) inferredTargetRole = 'Backend Engineer';

  return {
    rawText,
    name: name || 'Candidate',
    title: title || 'Software Professional',
    email: emailMatch ? emailMatch[0] : '',
    phone: phoneMatch ? phoneMatch[0] : '',
    location: '',
    links: {
      linkedin: linkedinMatch ? (linkedinMatch[0].startsWith('http') ? linkedinMatch[0] : `https://${linkedinMatch[0]}`) : '',
      github: githubMatch ? (githubMatch[0].startsWith('http') ? githubMatch[0] : `https://${githubMatch[0]}`) : '',
      portfolio: ''
    },
    summary: summary.substring(0, 800),
    targetRole: inferredTargetRole,
    detectedJobTitles,
    measurableAchievements,
    skills: categorized,
    experience,
    education,
    projects,
    certifications
  };
}
