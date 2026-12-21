export function calculateScore(word: string, chars: string, limits: number[]): number {
  const count: number[] = new Array(26).fill(0);
  for (const ch of word) count[ch.charCodeAt(0) - 97]++;
  let total = 0;
  // each listed letter scores its occurrences, capped at its limit
  for (let i = 0; i < chars.length; i++) total += Math.min(count[chars.charCodeAt(i) - 97], limits[i]);
  return total;
}
