import assert from 'node:assert';
import { evaluateAnswer, resolveAiProvider, buildLanguageInstruction } from './services/aiService.js';
import { WORLD_LANGUAGES, LANGUAGE_REGIONS } from '../frontend/src/data/worldLanguages.js';

console.log('=== Running Multilingual AI Interview Evaluation Tests ===\n');

async function testMultilingual() {
  const question = "Can you explain how React handles reconciliation and what role the virtual DOM plays?";

  // 1. Hindi Technical Response
  console.log('--- 1. Testing Hindi Technical Answer ---');
  const hindiAnswer = "रिएक्ट में रिकॉन्सिलेशन एक डिफिंग एल्गोरिदम है जिसमें वर्चुअल डॉम रियल डॉम के साथ तुलना करता है। जब कंपोनेंट की स्टेट बदलती है, तो रिएक्ट नया वर्चुअल डॉम ट्री बनाता है और केवल बदले हुए नोड्स को रियल डॉम में कमिट करता है, जिससे ब्राउज़र की परफॉर्मेंस तेज़ रहती है।";
  const hindiEval = await evaluateAnswer(question, hindiAnswer, { category: 'Technical' });
  assert(hindiEval.isValid === true, "Hindi technical answer is marked VALID");
  assert(hindiEval.score >= 7.0, `Hindi answer receives high score (${hindiEval.score}/10)`);
  assert(hindiEval.verdict !== 'Invalid Response', "Hindi answer does not receive Invalid Response verdict");
  console.log(`✓ PASS: Hindi response evaluated successfully with score ${hindiEval.score}/10 and verdict "${hindiEval.verdict}"`);

  // 2. Hinglish Technical Response
  console.log('\n--- 2. Testing Hinglish Technical Answer ---');
  const hinglishAnswer = "React me reconciliation ek diffing process hai jisme Virtual DOM real DOM ke sath compare hota hai. State change hone par React fiber tree recalculate karta hai aur batch updates commit karta hai jisse DOM manipulation minimum hoti hai aur performance improve hoti hai.";
  const hinglishEval = await evaluateAnswer(question, hinglishAnswer, { category: 'Technical' });
  assert(hinglishEval.isValid === true, "Hinglish technical answer is marked VALID");
  assert(hinglishEval.score >= 7.0, `Hinglish answer receives high score (${hinglishEval.score}/10)`);
  console.log(`✓ PASS: Hinglish response evaluated successfully with score ${hinglishEval.score}/10`);

  // 3. Spanish Technical Response
  console.log('\n--- 3. Testing Spanish Technical Answer ---');
  const spanishAnswer = "La reconciliación en React es el algoritmo mediante el cual compara el Virtual DOM con el DOM real utilizando un proceso de diffing eficiente. Cuando el estado cambia, genera un nuevo árbol y aplica únicamente las mutaciones necesarias en lote para optimizar el rendimiento.";
  const spanishEval = await evaluateAnswer(question, spanishAnswer, { category: 'Technical' });
  assert(spanishEval.isValid === true, "Spanish technical answer is marked VALID");
  assert(spanishEval.score >= 7.0, `Spanish answer receives high score (${spanishEval.score}/10)`);
  console.log(`✓ PASS: Spanish response evaluated successfully with score ${spanishEval.score}/10`);

  // 4. Hindi Non-Attempt ("मुझे नहीं पता")
  console.log('\n--- 4. Testing Multilingual Non-Attempt Detection ---');
  const hindiNonAttempt = "मुझे नहीं पता";
  const hindiNonAttemptEval = await evaluateAnswer(question, hindiNonAttempt, { category: 'Technical' });
  assert(hindiNonAttemptEval.validity.status === 'INSUFFICIENT', "Hindi 'मुझे नहीं पता' recognized as INSUFFICIENT non-attempt");
  assert(hindiNonAttemptEval.score <= 1.5, "Hindi non-attempt receives low score");
  console.log(`✓ PASS: Hindi non-attempt correctly flagged as ${hindiNonAttemptEval.validity.status}`);

  // 5. Hinglish Non-Attempt ("mujhe nahi pata")
  console.log('\n--- 5. Testing Hinglish Non-Attempt Detection ---');
  const hinglishNonAttempt = "mujhe nahi pata";
  const hinglishNonAttemptEval = await evaluateAnswer(question, hinglishNonAttempt, { category: 'Technical' });
  assert(hinglishNonAttemptEval.validity.status === 'INSUFFICIENT', "Hinglish 'mujhe nahi pata' recognized as INSUFFICIENT non-attempt");
  console.log(`✓ PASS: Hinglish non-attempt correctly flagged as ${hinglishNonAttemptEval.validity.status}`);

  // 6. OpenAI vs Gemini Provider Auto-Detection
  console.log('\n--- 6. Testing OpenAI & Gemini Provider Resolution ---');
  const openaiRes = resolveAiProvider('sk-proj-sample-key-12345');
  assert.strictEqual(openaiRes.provider, 'openai', 'sk-* keys must resolve to openai');
  assert.strictEqual(openaiRes.isUserProvided, true, 'sk-* must be flagged as user provided');
  const geminiRes = resolveAiProvider('AIzaSySampleGeminiKey');
  assert.strictEqual(geminiRes.provider, 'gemini', 'AIza* keys must resolve to gemini');
  assert.strictEqual(geminiRes.isUserProvided, true, 'AIza* must be flagged as user provided');
  console.log('✓ PASS: Provider auto-detection routes sk-* to OpenAI and AIza* to Gemini');

  // 7. Global Country Language Prompt Directive & Catalog Coverage
  console.log('\n--- 7. Testing All-Countries Global Language Catalog & OpenAI Directive ---');
  assert(WORLD_LANGUAGES.length >= 90, `Expected >= 90 country languages, found ${WORLD_LANGUAGES.length}`);
  for (const region of ['Asia', 'Europe', 'Americas', 'Middle East', 'Africa', 'Oceania']) {
    assert(LANGUAGE_REGIONS.includes(region), `Missing region ${region}`);
    const countInRegion = WORLD_LANGUAGES.filter((l) => l.region === region).length;
    assert(countInRegion >= 2, `Expected multiple languages in region ${region}, got ${countInRegion}`);
  }
  const jpLang = WORLD_LANGUAGES.find((l) => l.id === 'ja-JP');
  assert(jpLang && jpLang.country === 'Japan', 'Expected Japan (ja-JP) in catalog');
  const directive = buildLanguageInstruction(jpLang);
  assert(directive.includes('Japanese') && directive.includes('Japan'), 'Language directive must instruct OpenAI/Gemini to answer in target country language');
  console.log(`✓ PASS: Verified ${WORLD_LANGUAGES.length} world country languages across all 6 global regions + OpenAI directive`);

  console.log('\n=== ALL MULTILINGUAL & OPENAI GLOBAL LANGUAGE CHECKS PASSED! ===');
}

testMultilingual().catch(err => {
  console.error('Multilingual test failure:', err);
  process.exit(1);
});

