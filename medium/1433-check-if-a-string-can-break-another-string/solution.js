/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
var checkIfCanBreak = function (s1, s2) {
  // Counting sort over 26 letters, then compare the sorted strings through prefix counts.
  const c1 = new Array(26).fill(0);
  const c2 = new Array(26).fill(0);
  for (const ch of s1) c1[ch.charCodeAt(0) - 97]++;
  for (const ch of s2) c2[ch.charCodeAt(0) - 97]++;
  // a[i] >= b[i] for every i  <=>  prefix count of a <= prefix count of b at every letter.
  let p1 = 0;
  let p2 = 0;
  let s1Ge = true;
  let s2Ge = true;
  for (let i = 0; i < 26; i++) {
    p1 += c1[i];
    p2 += c2[i];
    if (p1 > p2) s1Ge = false;
    if (p2 > p1) s2Ge = false;
  }
  return s1Ge || s2Ge;
};

module.exports = { checkIfCanBreak };
