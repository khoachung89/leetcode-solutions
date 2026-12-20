export function commonChars(words: string[]): string[] {
  // common[i] = smallest count of letter i in any word seen so far
  const common: number[] = new Array(26).fill(Infinity);
  for (const w of words) {
    const cnt: number[] = new Array(26).fill(0);
    for (let j = 0; j < w.length; j++) cnt[w.charCodeAt(j) - 97]++;
    for (let i = 0; i < 26; i++) common[i] = Math.min(common[i], cnt[i]);
  }
  const ans: string[] = [];
  for (let i = 0; i < 26; i++) {
    for (let t = 0; t < common[i]; t++) ans.push(String.fromCharCode(97 + i));
  }
  return ans;
}
