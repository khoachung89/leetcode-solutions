/**
 * Dijkstra over permutations; a state is the array joined into a string.
 * @param {number[]} nums
 * @param {number[]} pre
 * @param {number[]} cost
 * @return {number}
 */
var sortArray = function (nums, pre, cost) {
  const start = nums.join(",");
  const goal = [...nums].sort((a, b) => a - b).join(",");
  const dist = new Map([[start, 0]]);
  // binary min-heap of [distance, state]
  const heap = [[0, start]];
  const push = (item) => {
    heap.push(item);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p][0] <= heap[i][0]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length > 0) {
      heap[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1;
        let m = i;
        if (l < heap.length && heap[l][0] < heap[m][0]) m = l;
        if (r < heap.length && heap[r][0] < heap[m][0]) m = r;
        if (m === i) break;
        [heap[m], heap[i]] = [heap[i], heap[m]];
        i = m;
      }
    }
    return top;
  };
  while (heap.length > 0) {
    const [d, state] = pop();
    if (state === goal) return d;
    if (d > dist.get(state)) continue;
    const arr = state.split(",");
    for (let k = 0; k < pre.length; k++) {
      const p = pre[k];
      const next = arr.slice(0, p).reverse().concat(arr.slice(p)).join(",");
      const nd = d + cost[k];
      if (!dist.has(next) || nd < dist.get(next)) {
        dist.set(next, nd);
        push([nd, next]);
      }
    }
  }
  return -1;
};

module.exports = { sortArray };
