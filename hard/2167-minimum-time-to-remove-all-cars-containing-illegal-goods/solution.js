/**
 * @param {string} s
 * @return {number}
 */
var minimumTime = function (s) {
  const n = s.length;
  let best = n; // remove everything from the right end
  let left = 0; // cheapest cost to clear every '1' in s[0..i]
  for (let i = 0; i < n; i++) {
    // Either remove the prefix from the left, or pay 2 to take this car from the middle.
    left = Math.min(left + (s[i] === "1" ? 2 : 0), i + 1);
    // Everything after i is removed from the right end.
    best = Math.min(best, left + n - 1 - i);
  }
  return best;
};

module.exports = { minimumTime };
