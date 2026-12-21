export function findWordsContaining(words: string[], x: string): number[] {
  const result: number[] = [];
  words.forEach((w, i) => {
    if (w.includes(x)) result.push(i);
  });
  return result;
}
