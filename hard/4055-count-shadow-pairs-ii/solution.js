/**
 * @param {number[]} nums
 * @return {number}
 */
var shadowPairs = function (nums) {
  // Pair (i, j) is valid when nums[i] < nums[j] and the open box
  // (i, j) x (nums[i], nums[j]) holds no point (k, nums[k]).
  const n = nums.length;
  const vals = [...new Set(nums)].sort((a, b) => a - b);
  const m = vals.length;
  const index = new Map(vals.map((v, i) => [v, i]));
  const rank = nums.map((x) => index.get(x));
  const tree = new Int32Array(m + 1);
  let log = 0;
  while (1 << (log + 1) <= m) log++;
  const add = (r, d) => {
    for (r++; r <= m; r += r & -r) tree[r] += d;
  };
  const below = (r) => { // number of stored ranks < r
    let s = 0;
    for (; r > 0; r -= r & -r) s += tree[r];
    return s;
  };
  const kth = (k) => { // rank of the k-th smallest stored rank (1-based k)
    let pos = 0;
    for (let j = log; j >= 0; j--) {
      const nxt = pos + (1 << j);
      if (nxt <= m && tree[nxt] < k) {
        pos = nxt;
        k -= tree[nxt];
      }
    }
    return pos;
  };
  const solve = (lo, hi) => {
    if (hi - lo < 2) return 0;
    const mid = (lo + hi) >> 1;
    let res = solve(lo, mid) + solve(mid, hi);
    // Left point i: cap = smallest rank > rank[i] among left points after i (m if none).
    const left = [];
    for (let i = mid - 1; i >= lo; i--) {
      const c = below(rank[i] + 1);
      left.push([c < mid - 1 - i ? kth(c + 1) : m, rank[i]]);
      add(rank[i], 1);
    }
    for (let i = lo; i < mid; i++) add(rank[i], -1);
    // Right point j: floor = largest rank < rank[j] among right points before j (0 if none).
    const right = [];
    for (let j = mid; j < hi; j++) {
      const c = below(rank[j]);
      right.push([rank[j], c > 0 ? kth(c) : 0]);
      add(rank[j], 1);
    }
    for (let j = mid; j < hi; j++) add(rank[j], -1);
    // Count pairs with floor <= rank[i] < rank[j] <= cap.
    left.sort((a, b) => b[0] - a[0]);
    right.sort((a, b) => b[0] - a[0]);
    let k = 0;
    const active = [];
    for (const [b, floor] of right) {
      while (k < left.length && left[k][0] >= b) {
        add(left[k][1], 1);
        active.push(left[k][1]);
        k++;
      }
      if (b > floor) res += below(b) - below(floor);
    }
    for (const r of active) add(r, -1);
    return res;
  };
  return solve(0, n);
};

module.exports = { shadowPairs };
