/**
 * @param {string} s
 * @return {number}
 */
var calculateScore = function (s) {
  const stacks = Array.from({ length: 26 }, () => []); // unmarked indexes of each letter, newest on top
  let score = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i) - 97;
    const mirror = stacks[25 - c];
    if (mirror.length) score += i - mirror.pop(); // the closest unmarked mirror letter
    else stacks[c].push(i);
  }
  return score;
};

module.exports = { calculateScore };
