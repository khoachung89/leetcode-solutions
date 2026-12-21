export function isValid(word: string): boolean {
  if (word.length < 3) return false;
  let vowel = false, consonant = false;
  for (const ch of word) {
    if (/[a-zA-Z]/.test(ch)) {
      if ("aeiouAEIOU".includes(ch)) vowel = true;
      else consonant = true;
    } else if (!(ch >= "0" && ch <= "9")) {
      return false;
    }
  }
  return vowel && consonant;
}
