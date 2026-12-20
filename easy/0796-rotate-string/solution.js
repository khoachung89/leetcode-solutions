/**
 * @param {string} s
 * @param {string} goal
 * @return {boolean}
 */
var rotateString = function (s, goal) {
  // every rotation of s is a substring of s + s
  return s.length === goal.length && (s + s).includes(goal);
};

module.exports = { rotateString };
