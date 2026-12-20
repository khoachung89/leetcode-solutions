/**
 * @param {number[]} nums
 * @return {number}
 */
var bestRotation = function (nums) {
  const n = nums.length;
  const diff = new Array(n + 1).fill(0); // diff[k]: change in score from rotation k-1 to k
  const add = (lo, hi) => {
    // +1 to every rotation in [lo, hi]
    diff[lo]++;
    diff[hi + 1]--;
  };
  for (let i = 0; i < n; i++) {
    // After rotating by k, nums[i] sits at index (i - k) mod n and scores when that index is >= nums[i].
    // Those k form the cyclic range from (i + 1) mod n to (i - nums[i]) mod n.
    const lo = (i + 1) % n,
      hi = (((i - nums[i]) % n) + n) % n;
    if (lo <= hi) add(lo, hi);
    else {
      add(lo, n - 1);
      add(0, hi);
    }
  }
  let bestK = 0,
    best = -1,
    score = 0;
  for (let k = 0; k < n; k++) {
    score += diff[k];
    if (score > best) {
      bestK = k;
      best = score;
    }
  }
  return bestK;
};

module.exports = { bestRotation };
