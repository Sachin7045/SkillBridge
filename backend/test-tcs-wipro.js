process.env.NODE_ENV = 'test';

import assert from 'node:assert';
import {
  TCS_INTERVIEW_QUESTIONS,
  WIPRO_INTERVIEW_QUESTIONS,
  COMPANY_PREP_GUIDES,
  getCompanyQuestions
} from './data/companyInterviewBank.js';
import { generateQuestions, evaluateAnswer } from './services/aiService.js';
import { ROLE_TAXONOMY } from './data/roleKeywords.js';

console.log('=== Running TCS & Wipro Complete Interview Bank Verification ===\n');

async function runTests() {
  const sampleResume = {
    name: 'Test Candidate',
    title: 'Software Engineer',
    skills: {
      languages: ['Java', 'Python', 'JavaScript', 'SQL'],
      frameworks: ['React', 'Node.js', 'Spring Boot'],
      databases: ['PostgreSQL', 'MySQL'],
      cloudAndDevops: ['Docker', 'AWS', 'Git']
    },
    experience: [
      {
        role: 'Software Developer Intern',
        company: 'Tech Corp',
        bullets: ['Built REST APIs in Node.js and PostgreSQL with 99.9% uptime.']
      }
    ]
  };

  // 1. Validate bank structure and round coverage
  assert(TCS_INTERVIEW_QUESTIONS.length >= 14, `Expected >= 14 TCS questions, got ${TCS_INTERVIEW_QUESTIONS.length}`);
  assert(WIPRO_INTERVIEW_QUESTIONS.length >= 9, `Expected >= 9 Wipro questions, got ${WIPRO_INTERVIEW_QUESTIONS.length}`);
  assert(COMPANY_PREP_GUIDES.TCS.tracks.length === 3, 'TCS has 3 hiring tracks (Ninja, Digital, Prime)');
  assert(COMPANY_PREP_GUIDES.Wipro.tracks.length === 3, 'Wipro has 3 hiring tracks (Elite, Turbo, Digital)');

  for (const q of [...TCS_INTERVIEW_QUESTIONS, ...WIPRO_INTERVIEW_QUESTIONS]) {
    assert(q.id && q.company && q.round && q.question && q.idealAnswer, `Incomplete entry ${q.id}`);
    assert(Array.isArray(q.tips) && q.tips.length === 3, `Expected 3 tips for ${q.id}`);
    assert(Array.isArray(q.keywords) && q.keywords.length >= 5, `Expected keywords for ${q.id}`);
  }
  console.log(`✓ PASS: Verified ${TCS_INTERVIEW_QUESTIONS.length} TCS + ${WIPRO_INTERVIEW_QUESTIONS.length} Wipro structured questions with verified ideal answers.`);

  // 2. Validate round filtering via generateQuestions & getCompanyQuestions
  const tcsAll = await generateQuestions(sampleResume, 'TCS');
  assert.strictEqual(tcsAll.length, TCS_INTERVIEW_QUESTIONS.length, 'TCS returns all TCS rounds');
  const tcsTech = await generateQuestions(sampleResume, 'TCS:technical');
  assert(tcsTech.length >= 10 && tcsTech.every(q => q.round === 'Technical'), 'TCS technical filter returns Technical questions');
  const tcsMr = await generateQuestions(sampleResume, 'TCS:mr');
  assert(tcsMr.length >= 2 && tcsMr.every(q => q.round.includes('MR')), 'TCS MR filter returns Managerial questions');
  const tcsHr = await generateQuestions(sampleResume, 'TCS:hr');
  assert(tcsHr.length >= 2 && tcsHr.every(q => q.round === 'HR'), 'TCS HR filter returns HR questions');

  const wiproAll = await generateQuestions(sampleResume, 'Wipro');
  assert.strictEqual(wiproAll.length, WIPRO_INTERVIEW_QUESTIONS.length, 'Wipro returns all Wipro rounds');
  const wiproTech = getCompanyQuestions('Wipro', 'technical');
  assert(wiproTech.length >= 6 && wiproTech.every(q => q.round === 'Technical'), 'Wipro technical filter returns Technical questions');
  const wiproHr = getCompanyQuestions('Wipro', 'hr');
  assert(wiproHr.length >= 2 && wiproHr.every(q => q.round === 'HR'), 'Wipro HR filter returns HR questions');

  const combined = await generateQuestions(sampleResume, 'TCS & Wipro');
  assert.strictEqual(combined.length, TCS_INTERVIEW_QUESTIONS.length + WIPRO_INTERVIEW_QUESTIONS.length, 'Combined TCS & Wipro returns full bank');
  console.log('✓ PASS: All company and round filters (Technical, MR/Scenario, HR, Combined) work accurately.');

  // 3. Validate AI Answer Evaluation against TCS & Wipro questions
  const tcsOopQuestion = TCS_INTERVIEW_QUESTIONS.find(q => q.id === 'tcs_tr_1');
  const oopEval = await evaluateAnswer(
    tcsOopQuestion.question,
    'The four pillars of OOPs are Encapsulation, Abstraction, Inheritance, and Polymorphism. Encapsulation uses private fields with getters and setters to protect object state like a bank balance. Abstraction hides complexity behind an interface. Inheritance lets child classes reuse parent behavior. Compile-time polymorphism uses method overloading with different parameter signatures, while runtime polymorphism uses method overriding via dynamic dispatch.',
    { category: tcsOopQuestion.category }
  );
  assert(oopEval.isValid === true && oopEval.score >= 7.5, `Expected TCS OOPs score >= 7.5, got ${oopEval.score}`);
  assert(oopEval.modelAnswer.includes('Encapsulation'), 'Ideal answer preserves TCS bank model solution');
  console.log(`✓ PASS: TCS OOPs evaluation scored ${oopEval.score}/10 (${oopEval.verdict})`);

  const wiproSqlQuestion = WIPRO_INTERVIEW_QUESTIONS.find(q => q.id === 'wipro_tr_3');
  const sqlEval = await evaluateAnswer(
    wiproSqlQuestion.question,
    'WHERE filters individual rows before GROUP BY executes and cannot use aggregate functions, whereas HAVING filters aggregated groups after GROUP BY such as HAVING COUNT(*) > 5. A Primary Key uniquely identifies every row and forbids NULL values with only one allowed per table, whereas a Unique Key allows NULL values and a Foreign Key maintains referential integrity. Views store reusable virtual SELECT queries for security while Stored Procedures precompile multi-step SQL execution.',
    { category: wiproSqlQuestion.category }
  );
  assert(sqlEval.isValid === true && sqlEval.score >= 7.5, `Expected Wipro SQL score >= 7.5, got ${sqlEval.score}`);
  assert(sqlEval.modelAnswer.includes('HAVING'), 'Ideal answer preserves Wipro SQL model solution');
  console.log(`✓ PASS: Wipro SQL evaluation scored ${sqlEval.score}/10 (${sqlEval.verdict})`);

  // 4. Verify TCS & Wipro ATS role profiles exist
  assert(Boolean(ROLE_TAXONOMY['TCS Digital / Prime Engineer']), 'TCS role taxonomy exists');
  assert(Boolean(ROLE_TAXONOMY['Wipro Elite / Turbo Engineer']), 'Wipro role taxonomy exists');
  console.log('✓ PASS: TCS & Wipro ATS Role Taxonomies registered cleanly.');

  console.log('\n=== ALL TCS & WIPRO COMPLETE PREP CHECKS PASSED! ===');
}

runTests().catch((err) => {
  console.error('TCS & Wipro verification failed:', err);
  process.exit(1);
});
