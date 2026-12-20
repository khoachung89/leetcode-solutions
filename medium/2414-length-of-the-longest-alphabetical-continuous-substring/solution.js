/**
 * @param {string} s
 * @return {number}
 */
var longestContinuousSubstring = function (s) {
  let best = 1;
  let run = 1;
  for (let i = 1; i < s.length; i++) {
    // extend the run when this letter is the one right after the previous letter
    run = s.charCodeAt(i) === s.charCodeAt(i - 1) + 1 ? run + 1 : 1;
    if (run > best) best = run;
  }
  return best;
};

module.exports = { longestContinuousSubstring };
