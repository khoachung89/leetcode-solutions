/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean[]}
 */
var subsequenceSumAfterCapping = function (nums, k) {
  const n = nums.length;
  const a = [...nums].sort((p, q) => p - q);
  const reach = new Uint8Array(k + 1); // reach[s]: some subset of the values below x sums to s
  reach[0] = 1;
  let i = 0;
  const ans = [];
  for (let x = 1; x <= n; x++) {
    // values smaller than x are not capped: add them to the subset sums
    while (i < n && a[i] < x) {
      const v = a[i];
      for (let s = k; s >= v; s--) if (reach[s - v]) reach[s] = 1;
      i++;
    }
    // the other n - i values all become x: use j of them
    const capped = n - i;
    let ok = false;
    for (let j = 0; j <= capped && j * x <= k; j++) {
      if (reach[k - j * x]) {
        ok = true;
        break;
      }
    }
    ans.push(ok);
  }
  return ans;
};

module.exports = { subsequenceSumAfterCapping };
