/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var countGood = function (nums, k) {
  const n = nums.length;
  const cnt = new Map();
  let pairs = 0; // equal pairs inside nums[left..right]
  let left = 0;
  let ans = 0;
  for (let right = 0; right < n; right++) {
    const x = nums[right];
    const c = cnt.get(x) || 0;
    pairs += c; // x pairs with every earlier copy in the window
    cnt.set(x, c + 1);
    // while the window is good, every extension to the right is good too
    while (pairs >= k) {
      ans += n - right;
      const y = nums[left];
      const cy = cnt.get(y) - 1;
      cnt.set(y, cy);
      pairs -= cy;
      left++;
    }
  }
  return ans;
};

module.exports = { countGood };
