/**
 * @param {string} s
 * @param {number[]} shifts
 * @return {string}
 */
var shiftingLetters = function (s, shifts) {
  const out = new Array(s.length);
  let total = 0; // sum of shifts[i..] modulo 26
  for (let i = s.length - 1; i >= 0; i--) {
    total = (total + shifts[i]) % 26;
    out[i] = String.fromCharCode(((s.charCodeAt(i) - 97 + total) % 26) + 97);
  }
  return out.join("");
};

module.exports = { shiftingLetters };
