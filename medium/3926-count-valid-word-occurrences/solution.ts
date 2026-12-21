export function countWordOccurrences(chunks: string[], queries: string[]): number[] {
  const s = chunks.join("");
  const n = s.length;
  const isLetter = (ch: string): boolean => ch >= "a" && ch <= "z";
  const counts = new Map<string, number>();
  const add = (w: string): void => {
    counts.set(w, (counts.get(w) ?? 0) + 1);
  };
  let start = -1; // start of the current word, -1 when outside a word
  for (let i = 0; i < n; i++) {
    const ch = s[i];
    const joiner = ch === "-" && i > 0 && i < n - 1 && isLetter(s[i - 1]) && isLetter(s[i + 1]);
    if (isLetter(ch) || joiner) {
      if (start < 0) start = i;
    } else if (start >= 0) {
      add(s.slice(start, i));
      start = -1;
    }
  }
  if (start >= 0) add(s.slice(start));
  return queries.map((q) => counts.get(q) ?? 0);
}
