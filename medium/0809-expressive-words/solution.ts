export function expressiveWords(s: string, words: string[]): number {
  const stretchy = (word: string): boolean => {
    let i = 0, j = 0;
    while (i < s.length && j < word.length) {
      if (s[i] !== word[j]) return false;
      const ch = s[i];
      const i0 = i, j0 = j;
      while (i < s.length && s[i] === ch) i++;
      while (j < word.length && word[j] === ch) j++;
      const runS = i - i0, runW = j - j0;
      // A run may only grow, and only to a length of 3 or more.
      if (runS < runW || (runS !== runW && runS < 3)) return false;
    }
    return i === s.length && j === word.length;
  };
  return words.filter(stretchy).length;
}
