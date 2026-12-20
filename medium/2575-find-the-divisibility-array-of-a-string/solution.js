/**
 * @param {string} word
 * @param {number} m
 * @return {number[]}
 */
var divisibilityArray = function (word, m) {
  let rem = 0; // stays below 10 * m <= 10^10, exact as a double
  const answer = new Array(word.length);
  for (let i = 0; i < word.length; i++) {
    rem = (rem * 10 + (word.charCodeAt(i) - 48)) % m;
    answer[i] = rem === 0 ? 1 : 0;
  }
  return answer;
};

module.exports = { divisibilityArray };
