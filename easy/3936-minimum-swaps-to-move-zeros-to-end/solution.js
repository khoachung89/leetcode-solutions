/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumSwaps = function (nums) {
  let zeros = 0;
  for (const x of nums) if (x === 0) zeros++;
  const keep = nums.length - zeros; // the first `keep` slots must end up holding non-zeros
  // every zero inside that prefix needs exactly one swap with a non-zero from the tail
  let swaps = 0;
  for (let i = 0; i < keep; i++) if (nums[i] === 0) swaps++;
  return swaps;
};

module.exports = { minimumSwaps };
