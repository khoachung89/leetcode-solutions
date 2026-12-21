/**
 * @param {number[]} nums
 * @return {number}
 */
var beautifulSplits = function (nums) {
  const n = nums.length;
  // z[i] = longest common prefix of nums and nums[i:]
  const z = new Int32Array(n);
  let left = 0, right = 0;
  for (let i = 1; i < n; i++) {
    if (i < right) z[i] = Math.min(right - i, z[i - left]);
    while (i + z[i] < n && nums[z[i]] === nums[i + z[i]]) z[i]++;
    if (i + z[i] > right) {
      left = i;
      right = i + z[i];
    }
  }

  let count = 0;
  let nxt = new Int32Array(n + 1); // nxt[j] = lcp(i + 1, j)
  let cur = new Int32Array(n + 1); // cur[j] = lcp(i, j) for j > i
  for (let i = n - 1; i >= 1; i--) {
    cur.fill(0);
    const vi = nums[i];
    for (let j = n - 1; j > i; j--) {
      if (nums[j] === vi) cur[j] = nxt[j + 1] + 1;
    }
    const firstOk = z[i] >= i; // nums1 = nums[0:i] is a prefix of nums[i:]
    for (let j = i + 1; j < n; j++) {
      const len = j - i; // length of nums2 = nums[i:j]
      if ((firstOk && len >= i) || (len <= n - j && cur[j] >= len)) count++;
    }
    [nxt, cur] = [cur, nxt];
  }
  return count;
};

module.exports = { beautifulSplits };
