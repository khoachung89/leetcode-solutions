/**
 * @param {number[][]} queries
 * @param {number} k
 * @return {number[]}
 */
var resultsArray = function (queries, k) {
  // binary max-heap holding the k smallest distances seen so far
  const heap = [];
  const push = (v) => {
    heap.push(v);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p] >= heap[i]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };
  const replaceTop = (v) => {
    heap[0] = v;
    let i = 0;
    for (;;) {
      const l = 2 * i + 1;
      const r = l + 1;
      let m = i;
      if (l < heap.length && heap[l] > heap[m]) m = l;
      if (r < heap.length && heap[r] > heap[m]) m = r;
      if (m === i) break;
      [heap[m], heap[i]] = [heap[i], heap[m]];
      i = m;
    }
  };
  const result = [];
  for (const [x, y] of queries) {
    const d = Math.abs(x) + Math.abs(y);
    if (heap.length < k) push(d);
    else if (d < heap[0]) replaceTop(d);
    result.push(heap.length === k ? heap[0] : -1);
  }
  return result;
};

module.exports = { resultsArray };
