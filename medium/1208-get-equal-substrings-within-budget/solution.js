/**
 * @param {string} s
 * @param {string} t
 * @param {number} maxCost
 * @return {number}
 */
var equalSubstring = function (s, t, maxCost) {
  const diff = (i) => Math.abs(s.charCodeAt(i) - t.charCodeAt(i));
  let left = 0, cost = 0, best = 0; // cost of the window s[left..right]
  for (let right = 0; right < s.length; right++) {
    cost += diff(right);
    while (cost > maxCost) cost -= diff(left++);
    best = Math.max(best, right - left + 1);
  }
  return best;
};

module.exports = { equalSubstring };
