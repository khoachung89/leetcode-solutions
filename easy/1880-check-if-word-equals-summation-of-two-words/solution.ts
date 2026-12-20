export function isSumEqual(firstWord: string, secondWord: string, targetWord: string): boolean {
  const value = (word: string): number => {
    let v = 0;
    for (const ch of word) v = v * 10 + (ch.charCodeAt(0) - 97); // 'a' -> 0, ..., 'j' -> 9
    return v;
  };
  return value(firstWord) + value(secondWord) === value(targetWord);
}
