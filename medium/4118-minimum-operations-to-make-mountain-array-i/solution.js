/**
 * @param {number[]} nums
 * @return {number}
 */
var minOperations = function (nums) {
  const n = nums.length;
  if (n < 3) return -1;
  const INF = 1 << 29;
  const V = Math.max(...nums) + n; // some optimal mountain uses only values 1..V
  // Given best[v] = cheapest cost of the neighbouring part with its value below v,
  // build the same table one element further: min over u < v of |a - u| + best[u].
  const step = (a, best) => {
    const out = new Int32Array(V + 1);
    out[0] = INF;
    out[1] = INF;
    let run = INF;
    for (let v = 2; v <= V; v++) {
      run = Math.min(run, Math.abs(a - (v - 1)) + best[v - 1]);
      out[v] = run;
    }
    return out;
  };
  const start = new Int32Array(V + 1);
  start[0] = INF;
  const right = new Array(n);
  let below = start;
  for (let i = n - 1; i >= 1; i--) {
    below = step(nums[i], below);
    right[i] = below;
  }
  let ans = INF;
  below = start;
  for (let p = 0; p < n - 1; p++) {
    if (p >= 1) {
      const r = right[p + 1];
      for (let v = 1; v <= V; v++) {
        const c = below[v] + Math.abs(nums[p] - v) + r[v];
        if (c < ans) ans = c;
      }
    }
    below = step(nums[p], below);
  }
  return ans;
};

module.exports = { minOperations };
