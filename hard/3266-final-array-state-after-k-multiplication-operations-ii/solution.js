const MOD = 1000000007n;

function powMod(b, e) {
  let r = 1n;
  b %= MOD;
  while (e > 0n) {
    if (e & 1n) r = (r * b) % MOD;
    b = (b * b) % MOD;
    e >>= 1n;
  }
  return r;
}

// min-heap of [value, index], ordered by value then index
function less(a, b) {
  return a[0] < b[0] || (a[0] === b[0] && a[1] < b[1]);
}
function push(h, x) {
  h.push(x);
  let i = h.length - 1;
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (!less(h[i], h[p])) break;
    [h[i], h[p]] = [h[p], h[i]];
    i = p;
  }
}
function pop(h) {
  const top = h[0];
  const last = h.pop();
  if (h.length) {
    h[0] = last;
    let i = 0;
    for (;;) {
      const l = 2 * i + 1, r = l + 1;
      let m = i;
      if (l < h.length && less(h[l], h[m])) m = l;
      if (r < h.length && less(h[r], h[m])) m = r;
      if (m === i) break;
      [h[i], h[m]] = [h[m], h[i]];
      i = m;
    }
  }
  return top;
}

/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} multiplier
 * @return {number[]}
 */
var getFinalState = function (nums, k, multiplier) {
  if (multiplier === 1) return nums;
  const n = nums.length;
  const mx = Math.max(...nums);
  const heap = [];
  nums.forEach((x, i) => push(heap, [x, i]));
  // phase 1: values stay below mx * multiplier <= 1e15, exact in a double
  while (k > 0 && heap[0][0] * multiplier <= mx) {
    const [x, i] = pop(heap);
    push(heap, [x * multiplier, i]);
    k--;
  }
  // phase 2: the operations now go round-robin in (value, index) order
  heap.sort((a, b) => (less(a, b) ? -1 : 1));
  const full = Math.floor(k / n), extra = k % n;
  const m = BigInt(multiplier);
  const base = powMod(m, BigInt(full));
  const res = new Array(n);
  heap.forEach(([x, i], pos) => {
    const f = pos < extra ? (base * m) % MOD : base;
    res[i] = Number(((BigInt(x) % MOD) * f) % MOD);
  });
  return res;
};

module.exports = { getFinalState };
