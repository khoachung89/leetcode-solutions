export function letterCasePermutation(s: string): string[] {
  // Build the strings prefix by prefix: a digit extends every prefix one way,
  // a letter extends every prefix two ways (lower and upper case).
  let results: string[] = [""];
  for (const ch of s) {
    const lower = ch.toLowerCase();
    const upper = ch.toUpperCase();
    const next: string[] = [];
    for (const p of results) {
      if (lower !== upper) {
        next.push(p + lower, p + upper);
      } else {
        next.push(p + ch);
      }
    }
    results = next;
  }
  return results;
}
