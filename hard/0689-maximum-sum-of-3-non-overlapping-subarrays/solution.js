/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var maxSumOfThreeSubarrays = function (nums, k) {
  // w[i]: sum of the window of length k that starts at i.
  const m = nums.length - k + 1;
  const w = new Array(m).fill(0);
  let s = 0;
  for (let i = 0; i < k; i++) s += nums[i];
  w[0] = s;
  for (let i = 1; i < m; i++) {
    s += nums[i + k - 1] - nums[i - 1];
    w[i] = s;
  }

  // left[i]: start of the best window in w[0..i] (smallest start on ties).
  const left = new Array(m).fill(0);
  for (let i = 1; i < m; i++) left[i] = w[i] > w[left[i - 1]] ? i : left[i - 1];
  // right[i]: start of the best window in w[i..m-1] (smallest start on ties).
  const right = new Array(m).fill(m - 1);
  for (let i = m - 2; i >= 0; i--) right[i] = w[i] >= w[right[i + 1]] ? i : right[i + 1];

  let best = null;
  let bestSum = -1;
  for (let j = k; j < m - k; j++) {
    // middle window, leaving room on both sides
    const a = left[j - k];
    const c = right[j + k];
    const total = w[a] + w[j] + w[c];
    if (total > bestSum) {
      // strict: keeps the lexicographically smallest answer
      bestSum = total;
      best = [a, j, c];
    }
  }
  return best;
};

module.exports = { maxSumOfThreeSubarrays };
