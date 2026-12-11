import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzeAtsResume } from './index.js';

test('scores a strong technical resume accurately and detects missing JD keywords', () => {
  const cv = 'Summary: Built and deployed a Node.js API serving 500+ users with 99% uptime. Skills: Node.js, JavaScript, REST. Projects: Automated workflow. Education: SMP.';
  const jd = 'Looking for Node.js JavaScript Docker Kubernetes REST developer';
  const res = analyzeAtsResume(cv, jd);
  assert.ok(res.overallScore >= 60);
  assert.ok(res.matchedKeywords.includes('node.js'));
  assert.ok(res.missingKeywords.includes('docker'));
  assert.ok(res.metricsDetected >= 2);
});
