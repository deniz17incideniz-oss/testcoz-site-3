import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

// A version is only useful when the visual bytes are available and unambiguous.
export function questionVersion(question, root = process.cwd()) {
  let imageHash = null;
  if (question.image) {
    const image = String(question.image).replace(/^\/+/, '');
    if (!/^images\/tests\/[a-z0-9._/-]+\.(?:svg|png|jpe?g|webp)$/i.test(image) || image.split('/').includes('..')) throw new Error('INVALID_IMAGE');
    const imagePath = path.resolve(root, image);
    const imageRoot = fs.realpathSync(path.resolve(root, 'images', 'tests')) + path.sep;
    const actualImage = fs.realpathSync(imagePath);
    if (!actualImage.startsWith(imageRoot)) throw new Error('INVALID_IMAGE');
    imageHash = crypto.createHash('sha256').update(fs.readFileSync(actualImage)).digest('hex');
  }
  const canonical = JSON.stringify([String(question.question || ''), question.choices, question.correctAnswer, String(question.explanation || ''), String(question.imageAlt || ''), imageHash]);
  return 'sha256:' + crypto.createHash('sha256').update(canonical).digest('hex');
}

// Build trusted records from the server's test, never from client-scored results.
// Storage and exactly-once semantics require a transactional store; this function
// deliberately performs no writes and cannot itself guarantee idempotency.
export function buildAttemptRecords({ attemptId, test, answers, mode, attemptedAt, root }) {
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(String(attemptId || ''))) throw new Error('INVALID_ATTEMPT_ID');
  if (!test || typeof test.slug !== 'string' || !Array.isArray(test.questions) || !test.questions.length) throw new Error('INVALID_TEST');
  if (!['normal', 'review'].includes(mode)) throw new Error('INVALID_MODE');
  if (!Array.isArray(answers) || answers.length !== test.questions.length) throw new Error('INVALID_ANSWERS');
  const date = new Date(attemptedAt);
  if (!Number.isFinite(date.getTime())) throw new Error('INVALID_DATE');
  const ids = new Set();
  return test.questions.map((question, index) => {
    if (!question.id || ids.has(question.id) || !Array.isArray(question.choices) || !Number.isInteger(question.correctAnswer) || question.correctAnswer < 0 || question.correctAnswer >= question.choices.length) throw new Error('INVALID_QUESTION');
    ids.add(question.id);
    const answer = answers[index];
    if (answer !== null && (!Number.isInteger(answer) || answer < 0 || answer >= question.choices.length)) throw new Error('INVALID_ANSWER');
    return { attemptId, testSlug: test.slug, questionId: question.id, questionVersion: questionVersion(question, root), selectedAnswerIndex: answer, correctAnswerIndex: question.correctAnswer, outcome: answer === null ? 'blank' : answer === question.correctAnswer ? 'correct' : 'wrong', attemptedAt: date.toISOString(), mode };
  });
}
