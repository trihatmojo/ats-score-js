const STOP_WORDS = new Set(['the','and','for','with','that','this','from','have','will','your','are','our','you','into','using','work','team','role']);
const ACTION_VERBS = ['built','architected','engineered','developed','implemented','designed','optimized','automated','deployed','led','created','launched'];

export function tokenize(text) {
  return String(text || '').toLowerCase().replace(/[^a-z0-9+#.\s-]/g, ' ').split(/\s+/).map((w) => w.replace(/^\.+|\.+$/g, '')).filter((w) => w.length >= 2 && !STOP_WORDS.has(w));
}

export function analyzeAtsResume(resumeText, jobDescription = '') {
  const resume = String(resumeText || '');
  const resumeTokens = new Set(tokenize(resume));
  const jdTokens = [...new Set(tokenize(jobDescription))];

  const matched = jdTokens.filter((t) => resumeTokens.has(t));
  const missing = jdTokens.filter((t) => !resumeTokens.has(t));
  const keywordScore = jdTokens.length ? Math.round((matched.length / jdTokens.length) * 100) : 75;

  const metricMatches = resume.match(/\b\d+(?:\.\d+)?\s*(?:%|x|\+|ms|s|k|m|hours?|days?|users?|tools?|agents?)(?=\s|$|[.,;])/gi) || [];
  const impactScore = Math.min(100, metricMatches.length * 25);

  const verbHits = ACTION_VERBS.filter((v) => resumeTokens.has(v));
  const actionScore = Math.min(100, verbHits.length * 20);

  const sections = ['summary', 'skills', 'projects', 'experience', 'education'].filter((s) => resume.toLowerCase().includes(s));
  const structureScore = Math.min(100, sections.length * 25);

  const overallScore = Math.round(keywordScore * 0.4 + impactScore * 0.25 + actionScore * 0.15 + structureScore * 0.2);

  return {
    overallScore,
    dimensions: { keywordScore, impactScore, actionScore, structureScore },
    matchedKeywords: matched,
    missingKeywords: missing.slice(0, 20),
    metricsDetected: metricMatches.length,
    actionVerbsDetected: verbHits
  };
}
