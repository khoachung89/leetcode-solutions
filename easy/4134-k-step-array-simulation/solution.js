/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var simulateArray = function (nums, k) {
  const n = nums.length;
  let cur = nums.slice();
  for (let step = 0; step < k; step++) {
    const nxt = cur.slice();
    for (let i = 0; i < n; i++) {
      if (i > 0 && cur[i] > cur[i - 1]) nxt[i]++;
      if (i < n - 1 && cur[i] <= cur[i + 1]) nxt[i]--;
    }
    cur = nxt;
  }
  return cur;
};

module.exports = { simulateArray };
