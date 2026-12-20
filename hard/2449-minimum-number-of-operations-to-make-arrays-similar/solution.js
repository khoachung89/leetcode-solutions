/**
 * @param {number[]} nums
 * @param {number[]} target
 * @return {number}
 */
var makeSimilar = function (nums, target) {
  // Each operation moves 2 units between two elements of the same
  // parity, so match odds with odds and evens with evens, both sorted.
  const split = (arr) => {
    const odd = arr.filter((x) => x % 2 === 1).sort((a, b) => a - b);
    const even = arr.filter((x) => x % 2 === 0).sort((a, b) => a - b);
    return [odd, even];
  };
  const [nOdd, nEven] = split(nums);
  const [tOdd, tEven] = split(target);
  let diff = 0;
  for (let i = 0; i < nOdd.length; i++) diff += Math.abs(nOdd[i] - tOdd[i]);
  for (let i = 0; i < nEven.length; i++) diff += Math.abs(nEven[i] - tEven[i]);
  // Every operation closes 4 units of total absolute difference.
  return diff / 4;
};

module.exports = { makeSimilar };
