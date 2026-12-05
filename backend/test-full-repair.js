import http from 'http';
import zlib from 'zlib';
import dotenv from 'dotenv';
import { connectMongoDB, isMongoConnected } from './db/mongo.js';
import { parseResumeFile, extractResumeStructure } from './services/resumeParser.js';
import { analyzeResume } from './services/atsAnalyzer.js';

dotenv.config({ path: new URL('./.env', import.meta.url) });
process.env.NODE_ENV = 'test';
const { default: app } = await import('./server.js');

let passed = 0;
let total = 0;

function assert(cond, msg) {
  total++;
  if (cond) {
    console.log(`✓ PASS: ${msg}`);
    passed++;
  } else {
    console.error(`✗ FAIL: ${msg}`);
    process.exitCode = 1;
  }
}

// Build a minimal valid PDF containing actual readable resume text
function buildMinimalPdfBuffer(textLines) {
  const escaped = textLines.map(l => `(${l.replace(/[()\\]/g, '\\$&')}) Tj T*`).join('\n');
  const streamContent = `BT\n/F1 11 Tf\n50 750 Td\n14 TL\n${escaped}\nET`;
  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${Buffer.byteLength(streamContent)} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n'
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf));
    pdf += obj;
  }
  const xrefPos = Buffer.byteLength(pdf);
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF\n`;
  return Buffer.from(pdf, 'utf-8');
}

// CRC32 helper for valid DOCX ZIP container
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0);
  }
  return (c ^ 0xffffffff) >>> 0;
}

// Build a minimal valid DOCX (OpenXML ZIP archive) readable by mammoth
function buildMinimalDocxBuffer(paragraphs) {
  const xmlEscape = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const body = paragraphs.map(p => `<w:p><w:r><w:t>${xmlEscape(p)}</w:t></w:r></w:p>`).join('');
  const files = [
    {
      name: '[Content_Types].xml',
      content: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'
    },
    {
      name: '_rels/.rels',
      content: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>'
    },
    {
      name: 'word/document.xml',
      content: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${body}</w:body></w:document>`
    }
  ];

  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const f of files) {
    const nameBuf = Buffer.from(f.name, 'utf-8');
    const dataBuf = Buffer.from(f.content, 'utf-8');
    const compressed = zlib.deflateRawSync(dataBuf);
    const crc = crc32(dataBuf);

    const localHeader = Buffer.alloc(30);
    localHeader.writeUInt32LE(0x04034b50, 0);
    localHeader.writeUInt16LE(20, 4);
    localHeader.writeUInt16LE(0, 6);
    localHeader.writeUInt16LE(8, 8); // deflate
    localHeader.writeUInt16LE(0, 10);
    localHeader.writeUInt16LE(0, 12);
    localHeader.writeUInt32LE(crc, 14);
    localHeader.writeUInt32LE(compressed.length, 18);
    localHeader.writeUInt32LE(dataBuf.length, 22);
    localHeader.writeUInt16LE(nameBuf.length, 26);
    localHeader.writeUInt16LE(0, 28);

    localParts.push(localHeader, nameBuf, compressed);

    const centralHeader = Buffer.alloc(46);
    centralHeader.writeUInt32LE(0x02014b50, 0);
    centralHeader.writeUInt16LE(20, 4);
    centralHeader.writeUInt16LE(20, 6);
    centralHeader.writeUInt16LE(0, 8);
    centralHeader.writeUInt16LE(8, 10);
    centralHeader.writeUInt16LE(0, 12);
    centralHeader.writeUInt16LE(0, 14);
    centralHeader.writeUInt32LE(crc, 16);
    centralHeader.writeUInt32LE(compressed.length, 20);
    centralHeader.writeUInt32LE(dataBuf.length, 24);
    centralHeader.writeUInt16LE(nameBuf.length, 28);
    centralHeader.writeUInt16LE(0, 30);
    centralHeader.writeUInt16LE(0, 32);
    centralHeader.writeUInt16LE(0, 34);
    centralHeader.writeUInt16LE(0, 36);
    centralHeader.writeUInt32LE(0, 38);
    centralHeader.writeUInt32LE(offset, 42);

    centralParts.push(centralHeader, nameBuf);
    offset += localHeader.length + nameBuf.length + compressed.length;
  }

  const centralBuf = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(files.length, 8);
  eocd.writeUInt16LE(files.length, 10);
  eocd.writeUInt32LE(centralBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...localParts, centralBuf, eocd]);
}

async function runTests() {
  console.log('=== Running SkillBridge Complete Repair & Full-Stack Verification ===\n');

  // 1. Valid PDF Resume Parsing
  const pdfBuf = buildMinimalPdfBuffer([
    'Aarav Sharma',
    'Senior Full Stack Developer',
    'aarav@example.com | +91-9876543210 | linkedin.com/in/aarav | github.com/aarav',
    'Summary',
    'Full stack engineer with 5 years experience scaling React, Node.js, TypeScript, PostgreSQL, and Docker systems.',
    'Skills',
    'Languages: JavaScript, TypeScript, Python, SQL',
    'Frameworks: React, Node.js, Express, Next.js',
    'Databases: PostgreSQL, Redis, MongoDB',
    'Cloud: AWS, Docker, CI/CD',
    'Experience',
    'Senior Software Engineer | FinPay | 2022 - Present',
    '- Architected payment microservices in Node.js and TypeScript handling 1.2M daily requests with 38% lower latency.',
    '- Engineered automated Docker CI/CD pipelines on AWS reducing deployment time by 55%.',
    'Education',
    'B.Tech Computer Science, IIT Delhi, 2019'
  ]);
  const parsedPdf = await parseResumeFile(pdfBuf, 'application/pdf', 'aarav_resume.pdf');
  assert(parsedPdf.name.includes('Aarav Sharma'), 'PDF parser extracts candidate name');
  assert(parsedPdf.email === 'aarav@example.com', 'PDF parser extracts email');
  assert(parsedPdf.skills.languages.includes('TypeScript'), 'PDF parser detects TypeScript');
  assert(parsedPdf.experience.length >= 1, 'PDF parser extracts work experience');
  assert(parsedPdf.education.length >= 1, 'PDF parser extracts education');

  // 2. Valid DOCX Resume Parsing
  const docxBuf = buildMinimalDocxBuffer([
    'Priya Nair',
    'Backend Engineer',
    'priya@example.org | +1-555-321-7788',
    'Skills',
    'Languages: Python, Go, SQL',
    'Databases: PostgreSQL, Redis',
    'Cloud: Kubernetes, Docker, AWS',
    'Experience',
    'Backend Engineer at CloudScale (2021 - Present)',
    '- Built distributed gRPC services in Go and Python processing 500k events/min.'
  ]);
  const parsedDocx = await parseResumeFile(
    docxBuf,
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'priya_backend.docx'
  );
  assert(parsedDocx.name.includes('Priya Nair'), 'DOCX parser extracts candidate name');
  assert(parsedDocx.skills.languages.includes('Python') && parsedDocx.skills.languages.includes('Go'), 'DOCX parser detects Python & Go');
  assert(!parsedDocx.skills.softSkills.includes('Agile/Scrum'), 'Does not inject fake soft skills when not present in resume');

  // 3. Unsupported File Rejection
  let unsupportedRejected = false;
  try {
    await parseResumeFile(Buffer.from('fake image bytes'), 'image/png', 'photo.png');
  } catch (e) {
    unsupportedRejected = /unsupported/i.test(e.message);
  }
  assert(unsupportedRejected, 'Rejects unsupported file formats cleanly');

  // 4. Empty File Rejection
  let emptyRejected = false;
  try {
    await parseResumeFile(Buffer.alloc(0), 'application/pdf', 'empty.pdf');
  } catch (e) {
    emptyRejected = /empty/i.test(e.message);
  }
  assert(emptyRejected, 'Rejects empty file buffer cleanly');

  // 5 & 6. Resume with missing sections vs Strong resume -> Different scores
  const sparseResume = extractResumeStructure('John Doe\njohn@test.com\nJunior developer interested in HTML5 and CSS3.');
  const sparseAnalysis = analyzeResume(sparseResume, 'Full Stack Developer');
  const strongAnalysis = analyzeResume(parsedPdf, 'Full Stack Developer');
  assert(strongAnalysis.atsScore > sparseAnalysis.atsScore + 25, `Different resumes produce distinct scores (Strong: ${strongAnalysis.atsScore} vs Sparse: ${sparseAnalysis.atsScore})`);

  // 7, 8, 9, 10, 11. Role & Custom JD Matching + Weighted Math + Partial/Missing Skills
  const fullStackMatch = analyzeResume(parsedPdf, 'Full Stack Developer');
  const backendOnFrontend = analyzeResume(parsedDocx, 'Frontend Engineer');
  assert(fullStackMatch.jobMatch.matchPercentage > backendOnFrontend.jobMatch.matchPercentage, 'Full Stack profile scores higher on Full Stack than Backend profile on Frontend');
  assert(backendOnFrontend.jobMatch.missingSkills.includes('React'), 'Missing React detected for Backend resume targeting Frontend Engineer');

  const customJD = 'Looking for a Principal Engineer skilled in TypeScript, React, Kubernetes, Terraform, and PostgreSQL.';
  const customJdResult = analyzeResume(parsedPdf, 'Full Stack Developer', customJD, 'Principal Platform Engineer');
  assert(customJdResult.jobMatch.targetRole === 'Principal Platform Engineer', 'Honors custom job title');
  assert(customJdResult.jobMatch.partiallyMatchedSkills.some(p => p.name === 'Kubernetes'), 'Detects partial skill match (Kubernetes via Docker)');
  assert(customJdResult.jobMatch.missingSkills.includes('Terraform'), 'Detects missing skill Terraform from custom JD');

  const c = customJdResult.components;
  const formulaScore = Math.max(0, Math.min(100, Math.round(
    c.structure.score * 0.20 +
    c.keywords.score * 0.30 +
    c.skills.score * 0.20 +
    c.experience.score * 0.15 +
    c.formatting.score * 0.10 +
    c.education.score * 0.05
  )));
  assert(customJdResult.atsScore === formulaScore, `Weighted ATS formula math exact (${customJdResult.atsScore} === ${formulaScore})`);

  // 14, 15, 17. Express API & MongoDB Integration Tests
  process.env.NODE_ENV = 'development';
  await connectMongoDB();
  const server = http.createServer(app);
  await new Promise(resolve => server.listen(0, resolve));
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}/api`;

  try {
    const healthRes = await fetch(`${baseUrl}/health`);
    const healthData = await healthRes.json();
    assert(healthRes.status === 200 && healthData.status === 'online', 'API /health responds online');
    console.log(`  [DB Mode verified: ${healthData.database}]`);

    // Invalid API request checks
    const badTextRes = await fetch(`${baseUrl}/resume/parse-text`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: 'hi' })
    });
    assert(badTextRes.status === 400, 'Rejects too-short parse-text payload with 400');

    // Multipart PDF upload via HTTP
    const form = new FormData();
    form.append('file', new Blob([pdfBuf], { type: 'application/pdf' }), 'aarav_resume.pdf');
    const uploadRes = await fetch(`${baseUrl}/resume/upload`, { method: 'POST', body: form });
    const uploadJson = await uploadRes.json();
    assert(uploadRes.status === 200 && uploadJson.success && uploadJson.analysis?.atsScore > 50, 'HTTP /api/resume/upload parses PDF and computes real ATS score');

    // Register & Login + Save & Retrieve Analysis History + Saved Resume
    const testEmail = `qa_${Date.now()}@skillbridge.dev`;
    const regRes = await fetch(`${baseUrl}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: testEmail, password: 'QaPassword123', name: 'QA Engineer' })
    });
    const regData = await regRes.json();
    assert(regRes.status === 201 && Boolean(regData.token), 'User registration issues JWT token');

    const token = regData.token;
    const saveHistRes = await fetch(`${baseUrl}/user-data/analyses`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        entry: {
          id: `qa_analysis_${Date.now()}`,
          resumeName: 'Aarav Sharma',
          targetRole: 'Full Stack Developer',
          atsScore: strongAnalysis.atsScore,
          matchPercentage: strongAnalysis.jobMatch.matchPercentage,
          ratingTier: strongAnalysis.ratingTier
        }
      })
    });
    assert(saveHistRes.status === 201, 'Saves ATS analysis history entry');

    const getHistRes = await fetch(`${baseUrl}/user-data/analyses`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const getHistJson = await getHistRes.json();
    assert(getHistRes.status === 200 && getHistJson.analyses.length === 1, 'Retrieves user-specific ATS analysis history');

    if (isMongoConnected()) {
      assert(healthData.database === 'mongodb', 'Live MongoDB database persistence verified active');
    }
  } finally {
    server.close();
    if (isMongoConnected()) {
      const mongoose = (await import('mongoose')).default;
      await mongoose.disconnect();
    }
  }

  console.log(`\n=== Full-Stack Verification Summary: ${passed}/${total} Passed ===`);
  if (passed !== total) process.exit(1);
}

runTests().catch(err => {
  console.error('Suite crashed:', err);
  process.exit(1);
});
