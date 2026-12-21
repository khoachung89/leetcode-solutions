// Binary min-heap of [key, value] pairs ordered by key.
class MinHeap {
  constructor() {
    this.a = [];
  }
  get size() {
    return this.a.length;
  }
  top() {
    return this.a[0];
  }
  push(item) {
    const a = this.a;
    a.push(item);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (a[p][0] <= a[i][0]) break;
      [a[p], a[i]] = [a[i], a[p]];
      i = p;
    }
  }
  pop() {
    const a = this.a;
    const last = a.pop();
    if (a.length > 0) {
      a[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1;
        const r = l + 1;
        let s = i;
        if (l < a.length && a[l][0] < a[s][0]) s = l;
        if (r < a.length && a[r][0] < a[s][0]) s = r;
        if (s === i) break;
        [a[s], a[i]] = [a[i], a[s]];
        i = s;
      }
    }
  }
}

/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} m
 * @return {number}
 */
var countSubarrays = function (nums, k, m) {
  const positions = new Map(); // value -> its indexes seen so far
  // Largest left end l for which v occurs at least m times in [l, r].
  const key = (v) => {
    const p = positions.get(v);
    return p.length >= m ? p[p.length - m] : -1;
  };
  const cnt1 = new Map(); // window [lo1, r]: at most k distinct
  const cnt2 = new Map(); // window [lo2, r]: at most k - 1 distinct
  let distinct1 = 0;
  let distinct2 = 0;
  let lo1 = 0;
  let lo2 = 0;
  const heap = new MinHeap();
  let total = 0;
  for (let r = 0; r < nums.length; r++) {
    const x = nums[r];
    if (!positions.has(x)) positions.set(x, []);
    positions.get(x).push(r);
    const c1 = cnt1.get(x) || 0;
    if (c1 === 0) distinct1++;
    cnt1.set(x, c1 + 1);
    const c2 = cnt2.get(x) || 0;
    if (c2 === 0) distinct2++;
    cnt2.set(x, c2 + 1);
    while (distinct1 > k) {
      const y = nums[lo1++];
      const c = cnt1.get(y) - 1;
      cnt1.set(y, c);
      if (c === 0) distinct1--;
    }
    while (distinct2 > k - 1) {
      const y = nums[lo2++];
      const c = cnt2.get(y) - 1;
      cnt2.set(y, c);
      if (c === 0) distinct2--;
    }
    heap.push([key(x), x]);
    if (distinct1 !== k) continue;
    // Left ends lo1 .. lo2-1 give exactly k distinct values, always the same
    // set (the values of [lo1, r]); each value needs l <= key(value).
    while ((cnt1.get(heap.top()[1]) || 0) === 0 || heap.top()[0] !== key(heap.top()[1])) heap.pop();
    const limit = Math.min(lo2 - 1, heap.top()[0]);
    if (limit >= lo1) total += limit - lo1 + 1;
  }
  return total;
};

module.exports = { countSubarrays };
