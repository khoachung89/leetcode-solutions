const MORSE = [".-", "-...", "-.-.", "-..", ".", "..-.", "--.", "....", "..", ".---", "-.-",
  ".-..", "--", "-.", "---", ".--.", "--.-", ".-.", "...", "-", "..-", "...-",
  ".--", "-..-", "-.--", "--.."];

export function uniqueMorseRepresentations(words: string[]): number {
  const codes = new Set<string>();
  for (const w of words) {
    let code = "";
    for (const ch of w) code += MORSE[ch.charCodeAt(0) - 97];
    codes.add(code);
  }
  return codes.size;
}
