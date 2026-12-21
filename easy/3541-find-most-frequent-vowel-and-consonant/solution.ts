export function maxFreqSum(s: string): number {
  const count: number[] = new Array(26).fill(0);
  for (const ch of s) count[ch.charCodeAt(0) - 97]++;
  let vowel = 0, consonant = 0;
  for (let i = 0; i < 26; i++) {
    if ("aeiou".includes(String.fromCharCode(97 + i))) vowel = Math.max(vowel, count[i]);
    else consonant = Math.max(consonant, count[i]);
  }
  return vowel + consonant;
}
