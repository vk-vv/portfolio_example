/**
 * Automated Verification Suite for S&AI Portfolio Requirements
 */

import fs from 'fs';

function runVerification() {
  console.log('--- Starting S&AI Portfolio Verification ---');
  let passCount = 0;
  let failCount = 0;

  function assert(condition, message) {
    if (condition) {
      console.log(`[PASS] ${message}`);
      passCount++;
    } else {
      console.error(`[FAIL] ${message}`);
      failCount++;
    }
  }

  const html = fs.readFileSync('index.html', 'utf8');
  const css = fs.readFileSync('src/style.css', 'utf8');

  assert(html.length > 0, 'index.html exists and is populated');
  assert(css.length > 0, 'src/style.css exists and is populated');

  // Required 6 sections
  assert(html.includes('id="about"'), 'Section 1: About Me present');
  assert(html.includes('id="skills"'), 'Section 2: Skills present');
  assert(html.includes('id="contributions"'), 'Section 3: S&AI Open-Source Contributions present');
  assert(html.includes('id="projects"'), 'Section 4: Projects present');
  assert(html.includes('id="education"'), 'Section 5: Education & Achievements present');
  assert(html.includes('id="contact"'), 'Section 6: Contact present');

  // All 10 S&AI PR links (96..105)
  for (let pr = 96; pr <= 105; pr++) {
    assert(
      html.includes(`https://github.com/S-AI-Projects/generative-ai-for-beginners/pull/${pr}`),
      `S&AI PR #${pr} hyperlink present`
    );
  }

  // Projects
  assert(html.includes('https://github.com/vk-vv/llm-pipeline-explorer'), 'llm-pipeline-explorer repo link present');
  assert(html.includes('https://github.com/vk-vv/perplexity_scorer'), 'perplexity_scorer repo link present');
  assert(html.includes('https://github.com/vk-vv/mini_google'), 'mini_google repo link present');

  // Contact & Certificates
  assert(html.includes('https://github.com/vk-vv'), 'GitHub profile link matches vk-vv');
  assert(html.includes('mailto:vv.xyzw@proton.me'), 'Email contact link present');
  assert(html.includes('https://www.linkedin.com/in/vedant-kakde-852a72452/'), 'LinkedIn contact link present');
  assert(html.includes('certificates/HACKTOBERFEST_Vedant_Kakde.pdf'), 'Hacktoberfest certificate link present');
  assert(html.includes('https://wecodecoders.in/verify/CS30-HGVN65'), 'CodeStar 30 verification link present');
  assert(fs.existsSync('certificates/HACKTOBERFEST_Vedant_Kakde.pdf'), 'Hacktoberfest certificate PDF exists in repo');

  // No placeholder / AI slop strings
  const forbidden = ['Lorem ipsum', 'John Doe', 'passionate learner', 'Staff Frontend', 'Instanced Geometric Canvas'];
  for (const term of forbidden) {
    assert(!html.toLowerCase().includes(term.toLowerCase()), `No placeholder term: "${term}"`);
  }

  console.log(`\nVerification Summary: ${passCount} passed, ${failCount} failed.`);
  if (failCount > 0) process.exit(1);
}

runVerification();
