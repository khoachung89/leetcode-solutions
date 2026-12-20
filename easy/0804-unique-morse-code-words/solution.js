const MORSE = [".-", "-...", "-.-.", "-..", ".", "..-.", "--.", "....", "..", ".---", "-.-",
  ".-..", "--", "-.", "---", ".--.", "--.-", ".-.", "...", "-", "..-", "...-",
  ".--", "-..-", "-.--", "--.."];

/**
 * @param {string[]} words
 * @return {number}
 */
var uniqueMorseRepresentations = function (words) {
  const codes = new Set();
  for (const w of words) {
    let code = "";
    for (const ch of w) code += MORSE[ch.charCodeAt(0) - 97];
    codes.add(code);
  }
  return codes.size;
};

module.exports = { uniqueMorseRepresentations };
