/**
 * @param {number[]} nums
 * @param {number[]} queries
 * @param {number} x
 * @return {number[]}
 */
var occurrencesOfElement = function (nums, queries, x) {
  const positions = [];
  nums.forEach((v, i) => {
    if (v === x) positions.push(i);
  });
  return queries.map((q) => (q <= positions.length ? positions[q - 1] : -1));
};

module.exports = { occurrencesOfElement };
