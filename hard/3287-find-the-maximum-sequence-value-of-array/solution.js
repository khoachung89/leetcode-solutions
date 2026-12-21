/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxValue = function (nums, k) {
  const n = nums.length;
  const V = 128; // every value is below 2^7, so is every OR

  // out[i][v] = 1 if some k elements of seq[0..i] have OR equal to v
  const reachable = (seq) => {
    const dp = Array.from({ length: k + 1 }, () => new Uint8Array(V));
    dp[0][0] = 1;
    const out = [];
    for (let i = 0; i < seq.length; i++) {
      const x = seq[i];
      for (let j = Math.min(i + 1, k); j >= 1; j--) {
        const from = dp[j - 1], to = dp[j];
        for (let v = 0; v < V; v++) if (from[v]) to[v | x] = 1;
      }
      out.push(Uint8Array.from(dp[k]));
    }
    return out;
  };

  const pre = reachable(nums);
  const suf = reachable(nums.slice().reverse()).reverse();
  let best = 0;
  for (let i = k - 1; i < n - k; i++) {
    const left = pre[i], right = suf[i + 1];
    for (let a = 0; a < V; a++) {
      if (!left[a]) continue;
      for (let b = 0; b < V; b++) if (right[b] && (a ^ b) > best) best = a ^ b;
    }
  }
  return best;
};

module.exports = { maxValue };
