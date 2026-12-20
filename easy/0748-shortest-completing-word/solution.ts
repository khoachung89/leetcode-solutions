export function shortestCompletingWord(licensePlate: string, words: string[]): string {
  const need: number[] = new Array(26).fill(0);
  for (const ch of licensePlate.toLowerCase()) {
    if (ch >= "a" && ch <= "z") need[ch.charCodeAt(0) - 97]++;
  }
  let ans: string | null = null;
  for (const w of words) {
    if (ans !== null && w.length >= ans.length) continue;
    const have: number[] = new Array(26).fill(0);
    for (const ch of w) have[ch.charCodeAt(0) - 97]++;
    if (need.every((c, i) => have[i] >= c)) ans = w;
  }
  return ans ?? "";
}
