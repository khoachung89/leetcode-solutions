export function removeAnagrams(words: string[]): string[] {
  const result: string[] = [];
  let prevKey: string | null = null;
  for (const w of words) {
    const key = w.split("").sort().join(""); // anagrams share the same sorted letters
    // A word is removed exactly when it is an anagram of the last kept word.
    if (key !== prevKey) {
      result.push(w);
      prevKey = key;
    }
  }
  return result;
}
