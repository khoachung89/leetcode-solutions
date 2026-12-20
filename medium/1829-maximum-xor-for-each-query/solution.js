/**
 * @param {number[]} nums
 * @param {number} maximumBit
 * @return {number[]}
 */
var getMaximumXor = function (nums, maximumBit) {
  const mask = maximumBit === 31 ? 0x7fffffff : (1 << maximumBit) - 1;
  let total = 0;
  for (const x of nums) total ^= x;
  const answer = [];
  for (let i = nums.length - 1; i >= 0; i--) {
    answer.push(total ^ mask); // flip every low bit: the best k
    total ^= nums[i]; // drop the last element for the next query
  }
  return answer;
};

module.exports = { getMaximumXor };
