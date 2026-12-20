/**
 * @param {number[]} nums
 * @param {number[]} queries
 * @return {number[]}
 */
var answerQueries = function (nums, queries) {
  const sorted = [...nums].sort((a, b) => a - b);
  const prefix = [];
  let total = 0;
  for (const x of sorted) {
    total += x;
    prefix.push(total);
  }
  // count of prefix sums <= q (upper bound)
  const upperBound = (q) => {
    let lo = 0, hi = prefix.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (prefix[mid] <= q) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  return queries.map(upperBound);
};

module.exports = { answerQueries };
