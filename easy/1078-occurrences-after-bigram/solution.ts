export function findOcurrences(text: string, first: string, second: string): string[] {
  const words = text.split(" ");
  const result: string[] = [];
  // Slide a window of three words; keep the third when the first two match.
  for (let i = 0; i + 2 < words.length; i++) {
    if (words[i] === first && words[i + 1] === second) result.push(words[i + 2]);
  }
  return result;
}
