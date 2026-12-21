/**
 * @param {number[]} nums
 * @param {number[]} freq
 * @return {number[]}
 */
var mostFrequentIDs = function (nums, freq) {
  const count = new Map();
  // binary max-heap of [count, id]; stale entries are skipped lazily
  const heap = [];
  const push = (item) => {
    heap.push(item);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p][0] >= heap[i][0]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };
  const pop = () => {
    const last = heap.pop();
    if (heap.length === 0) return;
    heap[0] = last;
    let i = 0;
    for (;;) {
      const l = 2 * i + 1, r = l + 1;
      let m = i;
      if (l < heap.length && heap[l][0] > heap[m][0]) m = l;
      if (r < heap.length && heap[r][0] > heap[m][0]) m = r;
      if (m === i) break;
      [heap[m], heap[i]] = [heap[i], heap[m]];
      i = m;
    }
  };
  const ans = [];
  for (let i = 0; i < nums.length; i++) {
    const c = (count.get(nums[i]) || 0) + freq[i];
    count.set(nums[i], c);
    push([c, nums[i]]);
    while (heap.length && heap[0][0] !== count.get(heap[0][1])) pop();
    ans.push(heap.length ? heap[0][0] : 0);
  }
  return ans;
};

module.exports = { mostFrequentIDs };
