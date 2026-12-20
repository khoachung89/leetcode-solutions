/**
 * @param {number[]} nums
 * @return {number}
 */
var countCompleteSubarrays = function (nums) {
  const total = new Set(nums).size;
  const cnt = new Map();
  let have = 0; // distinct values inside the window nums[left..right]
  let left = 0;
  let result = 0;
  for (const x of nums) {
    cnt.set(x, (cnt.get(x) || 0) + 1);
    if (cnt.get(x) === 1) have++;
    // Shrink while the window still holds every distinct value.
    while (have === total) {
      const y = nums[left++];
      cnt.set(y, cnt.get(y) - 1);
      if (cnt.get(y) === 0) have--;
    }
    // Every start in 0..left-1 gives a complete subarray ending here.
    result += left;
  }
  return result;
};

module.exports = { countCompleteSubarrays };
