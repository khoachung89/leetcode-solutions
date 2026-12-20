function isLetter(c: string): boolean {
  return (c >= "a" && c <= "z") || (c >= "A" && c <= "Z");
}

export function reverseOnlyLetters(s: string): string {
  const chars = s.split("");
  let i = 0;
  let j = chars.length - 1;
  while (i < j) {
    if (!isLetter(chars[i])) i++;
    else if (!isLetter(chars[j])) j--;
    else {
      [chars[i], chars[j]] = [chars[j], chars[i]];
      i++;
      j--;
    }
  }
  return chars.join("");
}
