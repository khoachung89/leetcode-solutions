export function firstPalindrome(words: string[]): string {
  for (const w of words) {
    let i = 0;
    let j = w.length - 1;
    while (i < j && w[i] === w[j]) {
      // compare from both ends inward
      i++;
      j--;
    }
    if (i >= j) return w;
  }
  return "";
}
