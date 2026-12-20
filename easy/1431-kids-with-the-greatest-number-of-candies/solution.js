/**
 * @param {number[]} candies
 * @param {number} extraCandies
 * @return {boolean[]}
 */
var kidsWithCandies = function (candies, extraCandies) {
  const best = Math.max(...candies);
  return candies.map((c) => c + extraCandies >= best);
};

module.exports = { kidsWithCandies };
