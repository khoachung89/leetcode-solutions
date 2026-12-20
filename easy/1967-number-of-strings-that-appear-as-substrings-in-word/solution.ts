export function numOfStrings(patterns: string[], word: string): number {
  let count = 0;
  for (const p of patterns) if (word.includes(p)) count++;
  return count;
}
