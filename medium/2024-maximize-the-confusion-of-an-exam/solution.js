/**
 * @param {string} answerKey
 * @param {number} k
 * @return {number}
 */
var maxConsecutiveAnswers = function (answerKey, k) {
  let t = 0;
  let f = 0; // counts of 'T' and 'F' inside the window
  let left = 0;
  let best = 0;
  for (let right = 0; right < answerKey.length; right++) {
    if (answerKey[right] === "T") t++;
    else f++;
    // the window is fixable if the rarer letter needs at most k flips
    while (Math.min(t, f) > k) {
      if (answerKey[left] === "T") t--;
      else f--;
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
};

module.exports = { maxConsecutiveAnswers };
