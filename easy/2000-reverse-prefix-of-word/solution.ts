export function reversePrefix(word: string, ch: string): string {
  const k = word.indexOf(ch);
  if (k === -1) return word;
  return word.slice(0, k + 1).split("").reverse().join("") + word.slice(k + 1);
}
