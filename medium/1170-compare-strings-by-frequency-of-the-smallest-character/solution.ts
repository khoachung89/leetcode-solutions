export function numSmallerByFrequency(queries: string[], words: string[]): number[] {
  const f = (s: string): number => {
    let best = "{"; // just after 'z'
    let count = 0;
    for (const c of s) {
      if (c < best) {
        best = c;
        count = 1;
      } else if (c === best) count++;
    }
    return count;
  };
  const size = 12;
  const cnt = new Array<number>(size).fill(0);
  for (const w of words) cnt[f(w)]++;
  // greater[v] = number of words with f(word) > v
  const greater = new Array<number>(size).fill(0);
  for (let v = size - 2; v >= 0; v--) greater[v] = greater[v + 1] + cnt[v + 1];
  return queries.map((q) => greater[Math.min(f(q), size - 1)]);
}
