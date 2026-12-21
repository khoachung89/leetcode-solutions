/**
 * @param {number} n
 * @param {number} limit
 * @return {number}
 */
var distributeCandies = function (n, limit) {
  // Ways to split m candies among 3 children with no upper limit.
  const ways = (m) => (m >= 0 ? ((m + 2) * (m + 1)) / 2 : 0);
  // Inclusion-exclusion over the children that get more than `limit`.
  const over = limit + 1;
  return ways(n) - 3 * ways(n - over) + 3 * ways(n - 2 * over) - ways(n - 3 * over);
};

module.exports = { distributeCandies };
