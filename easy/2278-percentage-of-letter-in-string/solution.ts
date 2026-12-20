export function percentageLetter(s: string, letter: string): number {
  let hits = 0;
  for (const c of s) if (c === letter) hits++;
  return Math.floor((hits * 100) / s.length); // round down
}
