/**
 * @param {string} s
 * @return {number}
 */
var maxPower = function (s) {
  let best = 1;
  let run = 1;
  for (let i = 1; i < s.length; i++) {
    // Extend the current run of equal letters, or start a new one.
    run = s[i] === s[i - 1] ? run + 1 : 1;
    if (run > best) best = run;
  }
  return best;
};

module.exports = { maxPower };
