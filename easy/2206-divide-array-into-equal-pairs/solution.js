/**
 * @param {number[]} nums
 * @return {boolean}
 */
var divideArray = function (nums) {
  const counts = new Array(501).fill(0);
  for (const x of nums) counts[x]++;
  return counts.every((c) => c % 2 === 0);
};

module.exports = { divideArray };
