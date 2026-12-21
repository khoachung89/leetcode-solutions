const BITS = 15;

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxXor = function (nums, k) {
  const n = nums.length;
  const size = (n + 1) * (BITS + 1) + 1;
  const child = [new Int32Array(size), new Int32Array(size)];
  const cnt = new Int32Array(size);
  let nodes = 1;
  const update = (x, d) => {
    let v = 0;
    for (let b = BITS - 1; b >= 0; b--) {
      const bit = (x >> b) & 1;
      if (child[bit][v] === 0) child[bit][v] = nodes++;
      v = child[bit][v];
      cnt[v] += d;
    }
  };
  const bestWith = (x) => {
    let v = 0, res = 0;
    for (let b = BITS - 1; b >= 0; b--) {
      const want = ((x >> b) & 1) ^ 1;
      const w = child[want][v];
      if (w && cnt[w] > 0) {
        res |= 1 << b;
        v = w;
      } else {
        v = child[want ^ 1][v];
      }
    }
    return res;
  };
  const prefix = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] ^ nums[i];

  // monotonic deques stored in arrays with head pointers
  const maxq = new Int32Array(n), minq = new Int32Array(n);
  let maxH = 0, maxT = 0, minH = 0, minT = 0;
  let left = 0, ans = 0;
  for (let r = 0; r < n; r++) {
    const x = nums[r];
    while (maxT > maxH && nums[maxq[maxT - 1]] <= x) maxT--;
    maxq[maxT++] = r;
    while (minT > minH && nums[minq[minT - 1]] >= x) minT--;
    minq[minT++] = r;
    update(prefix[r], 1); // start index r becomes available
    while (nums[maxq[maxH]] - nums[minq[minH]] > k) {
      update(prefix[left], -1);
      left++;
      if (maxq[maxH] < left) maxH++;
      if (minq[minH] < left) minH++;
    }
    ans = Math.max(ans, bestWith(prefix[r + 1]));
  }
  return ans;
};

module.exports = { maxXor };
