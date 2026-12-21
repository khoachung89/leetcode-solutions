/**
 * @param {number[]} nums
 * @param {number[]} changeIndices
 * @return {number}
 */
var earliestSecondToMarkIndices = function (nums, changeIndices) {
  const n = nums.length, m = changeIndices.length;
  let total = n; // cost if every index is decremented to 0 then marked
  for (const x of nums) total += x;
  const first = new Array(n).fill(-1);
  for (let s = m - 1; s >= 0; s--) first[changeIndices[s] - 1] = s;

  const can = (t) => {
    let free = 0; // seconds after the current one not yet given a job
    let need = total; // seconds still needed by indices that are not reset
    const heap = new MinHeap(); // values of the indices we reset
    for (let s = t - 1; s >= 0; s--) {
      const i = changeIndices[s] - 1;
      const v = nums[i];
      if (v <= 1 || first[i] !== s) {
        free++; // resetting here would not save anything
        continue;
      }
      if (free === 0) {
        // no later second left to mark i; swap out a cheaper reset if any
        if (heap.size() === 0 || heap.peek() >= v) {
          free++;
          continue;
        }
        need += heap.pop() + 1; // that index goes back to the slow way
        free += 2; // its reset and mark seconds return
      }
      heap.push(v);
      need -= v + 1; // i is reset at s and marked later
      free--; // the later mark of i
    }
    return free >= need;
  };

  let lo = n, hi = m + 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (can(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo <= m ? lo : -1;
};

class MinHeap {
  constructor() {
    this.a = [];
  }
  size() {
    return this.a.length;
  }
  peek() {
    return this.a[0];
  }
  push(x) {
    const a = this.a;
    a.push(x);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (a[p] <= a[i]) break;
      [a[p], a[i]] = [a[i], a[p]];
      i = p;
    }
  }
  pop() {
    const a = this.a;
    const top = a[0];
    const last = a.pop();
    if (a.length > 0) {
      a[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1;
        let s = i;
        if (l < a.length && a[l] < a[s]) s = l;
        if (r < a.length && a[r] < a[s]) s = r;
        if (s === i) break;
        [a[s], a[i]] = [a[i], a[s]];
        i = s;
      }
    }
    return top;
  }
}

module.exports = { earliestSecondToMarkIndices };
