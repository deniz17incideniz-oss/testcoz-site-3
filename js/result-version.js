// Detect stale open tabs after an editorial release. This is not an authorization token.
export async function resultVersion(questions) {
  const content = questions.map(q => [
    q.id, q.question, q.choices, q.correctAnswer, q.image || "", q.imageAlt || ""
  ]);
  const bytes = new TextEncoder().encode(JSON.stringify(content));
  const digest = await globalThis.crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("");
}
