/**
 * @param {number[]} nums
 * @return {number}
 */
var rob = function (nums) {
  const n = nums.length;
  if (n === 1) return nums[0];

  // best loot on nums[lo..hi] laid out in a straight line
  const robLine = (lo, hi) => {
    let take = 0; // best when the previous house was robbed
    let skip = 0; // best when it was not
    for (let i = lo; i <= hi; i++) {
      const newTake = skip + nums[i];
      skip = Math.max(take, skip);
      take = newTake;
    }
    return Math.max(take, skip);
  };

  // the first and last houses are neighbours, so at most one of them is robbed
  return Math.max(robLine(0, n - 2), robLine(1, n - 1));
};

module.exports = { rob };
