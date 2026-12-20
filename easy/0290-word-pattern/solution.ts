export function wordPattern(pattern: string, s: string): boolean {
  const words = s.split(" ").filter((w) => w.length > 0);
  if (words.length !== pattern.length) return false;
  // The mapping must be a bijection, so check it in both directions.
  const charToWord = new Map<string, string>();
  const wordToChar = new Map<string, string>();
  for (let i = 0; i < words.length; i++) {
    const ch = pattern[i];
    const word = words[i];
    if (!charToWord.has(ch)) charToWord.set(ch, word);
    if (!wordToChar.has(word)) wordToChar.set(word, ch);
    if (charToWord.get(ch) !== word || wordToChar.get(word) !== ch) return false;
  }
  return true;
}
