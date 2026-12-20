export function lengthOfLastWord(s: string): number {
  let i = s.length - 1;
  while (i >= 0 && s[i] === " ") i--; // skip trailing spaces
  let length = 0;
  while (i >= 0 && s[i] !== " ") {
    // count the letters of the last word
    length++;
    i--;
  }
  return length;
}
