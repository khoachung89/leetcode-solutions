/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumReplacement = function (nums) {
  let ops = 0;
  let limit = nums[nums.length - 1]; // every piece to the left must stay <= limit
  for (let i = nums.length - 2; i >= 0; i--) {
    const x = nums[i];
    if (x <= limit) {
      limit = x;
      continue;
    }
    const parts = Math.floor((x + limit - 1) / limit); // fewest pieces, each <= limit
    ops += parts - 1;
    limit = Math.floor(x / parts); // the largest possible smallest piece
  }
  return ops;
};

module.exports = { minimumReplacement };
