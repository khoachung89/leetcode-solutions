/**
 * @param {number[][]} nums
 * @return {number[]}
 */
var smallestRange = function (nums) {
  // One pointer per list; the heap holds [value, list index, position] of each pointed value.
  const heap = new MinHeap();
  let curMax = -Infinity;
  nums.forEach((lst, i) => {
    heap.push([lst[0], i, 0]);
    curMax = Math.max(curMax, lst[0]);
  });
  let best = [heap.peek()[0], curMax];
  for (;;) {
    const [lo, i, pos] = heap.pop();
    // The window [lo, curMax] holds one value from every list.
    if (curMax - lo < best[1] - best[0]) best = [lo, curMax];
    if (pos + 1 === nums[i].length) return best; // list i is used up
    const nxt = nums[i][pos + 1];
    curMax = Math.max(curMax, nxt);
    heap.push([nxt, i, pos + 1]);
  }
};

class MinHeap {
  constructor() {
    this.a = [];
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
      if (a[p][0] <= a[i][0]) break;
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
        let m = i;
        if (l < a.length && a[l][0] < a[m][0]) m = l;
        if (r < a.length && a[r][0] < a[m][0]) m = r;
        if (m === i) break;
        [a[m], a[i]] = [a[i], a[m]];
        i = m;
      }
    }
    return top;
  }
}

module.exports = { smallestRange };
