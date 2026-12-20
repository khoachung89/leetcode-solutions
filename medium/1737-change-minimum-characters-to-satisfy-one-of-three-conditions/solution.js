/**
 * @param {string} a
 * @param {string} b
 * @return {number}
 */
var minCharacters = function (a, b) {
  const ca = new Array(26).fill(0);
  const cb = new Array(26).fill(0);
  for (const ch of a) ca[ch.charCodeAt(0) - 97]++;
  for (const ch of b) cb[ch.charCodeAt(0) - 97]++;
  const m = a.length, n = b.length;
  let most = 0;
  for (let c = 0; c < 26; c++) most = Math.max(most, ca[c] + cb[c]);
  let best = m + n - most; // condition 3: one letter everywhere
  let pa = 0, pb = 0; // letters of a / b that are <= the split letter
  for (let i = 0; i < 25; i++) {
    pa += ca[i];
    pb += cb[i];
    best = Math.min(best, m - pa + pb); // a strictly below b
    best = Math.min(best, n - pb + pa); // b strictly below a
  }
  return best;
};

module.exports = { minCharacters };
