/**
 * @param {string} s
 * @param {string} goal
 * @return {boolean}
 */
var buddyStrings = function (s, goal) {
  if (s.length !== goal.length) return false;
  if (s === goal) {
    // Swapping two equal letters keeps the string unchanged.
    return new Set(s).size < s.length;
  }
  const diff = [];
  for (let i = 0; i < s.length; i++) {
    if (s[i] !== goal[i]) {
      diff.push(i);
      if (diff.length > 2) return false;
    }
  }
  if (diff.length !== 2) return false;
  const [i, j] = diff;
  return s[i] === goal[j] && s[j] === goal[i];
};

module.exports = { buddyStrings };
