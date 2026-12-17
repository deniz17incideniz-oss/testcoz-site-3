import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { buildAttemptRecords, questionVersion } from '../api/_lib/question-attempts.js';

test('versions include visual bytes and all answer-bearing content', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'testcoz-version-'));
  try {
    fs.mkdirSync(path.join(root, 'images', 'tests'), { recursive: true });
    const image = path.join(root, 'images', 'tests', 'figure.svg');
    fs.writeFileSync(image, '<svg>one</svg>');
    const q = { id: 'q', question: 'Soru', choices: ['A', 'B'], correctAnswer: 0, explanation: 'A', image: 'images/tests/figure.svg' };
    const v = questionVersion(q, root);
    expect(questionVersion({ ...q, explanation: 'Yeni' }, root)).not.toBe(v);
    expect(questionVersion({ ...q, correctAnswer: 1 }, root)).not.toBe(v);
    fs.writeFileSync(image, '<svg>two</svg>');
    expect(questionVersion(q, root)).not.toBe(v);
    expect(() => questionVersion({ ...q, image: 'images/tests/../../secret.svg' }, root)).toThrow('INVALID_IMAGE');
    fs.unlinkSync(image);
    expect(() => questionVersion(q, root)).toThrow();
  } finally { fs.rmSync(root, { recursive: true, force: true }); }
});

test('attempts are validated and scored on the server', () => {
  const testData = { slug: 'sample', questions: [{ id: 'a', question: 'One', choices: ['A', 'B'], correctAnswer: 1 }, { id: 'b', question: 'Two', choices: ['A', 'B'], correctAnswer: 0 }] };
  const input = { attemptId: 'f1af2653-b264-4ce6-83d5-0e6d1842a83e', test: testData, answers: [0, null], mode: 'normal', attemptedAt: '2026-12-12T10:00:00Z' };
  const result = buildAttemptRecords(input);
  expect(result.map(x => x.outcome)).toEqual(['wrong', 'blank']);
  expect(result[0].correctAnswerIndex).toBe(1);
  expect(() => buildAttemptRecords({ ...input, answers: [0, '1'] })).toThrow('INVALID_ANSWER');
  expect(() => buildAttemptRecords({ ...input, answers: [5, null] })).toThrow('INVALID_ANSWER');
  expect(() => buildAttemptRecords({ ...input, answers: [0] })).toThrow('INVALID_ANSWERS');
  expect(() => buildAttemptRecords({ ...input, mode: 'learning' })).toThrow('INVALID_MODE');
});
