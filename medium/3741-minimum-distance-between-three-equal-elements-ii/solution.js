/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumDistance = function (nums) {
  // distance of sorted indices i < j < k is 2 * (k - i);
  // keep only the last two indices of each value
  const older = new Map();
  const newer = new Map();
  let best = -1;
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i];
    if (!newer.has(x)) {
      newer.set(x, i);
      continue;
    }
    if (older.has(x)) {
      const d = 2 * (i - older.get(x));
      if (best < 0 || d < best) best = d;
    }
    older.set(x, newer.get(x));
    newer.set(x, i);
  }
  return best;
};

module.exports = { minimumDistance };
