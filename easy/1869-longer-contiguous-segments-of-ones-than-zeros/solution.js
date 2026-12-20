/**
 * @param {string} s
 * @return {boolean}
 */
var checkZeroOnes = function (s) {
  const best = { 0: 0, 1: 0 };
  let run = 0;
  for (let i = 0; i < s.length; i++) {
    run = i > 0 && s[i - 1] === s[i] ? run + 1 : 1;
    if (run > best[s[i]]) best[s[i]] = run;
  }
  return best[1] > best[0];
};

module.exports = { checkZeroOnes };
