/**
 * @param {number[]} gifts
 * @param {number} k
 * @return {number}
 */
var pickGifts = function (gifts, k) {
  const heap = gifts.slice(); // max-heap stored in an array
  const down = (i) => {
    const n = heap.length;
    for (;;) {
      let big = i;
      const l = 2 * i + 1, r = l + 1;
      if (l < n && heap[l] > heap[big]) big = l;
      if (r < n && heap[r] > heap[big]) big = r;
      if (big === i) return;
      [heap[i], heap[big]] = [heap[big], heap[i]];
      i = big;
    }
  };
  for (let i = (heap.length >> 1) - 1; i >= 0; i--) down(i);
  for (let s = 0; s < k; s++) {
    if (heap[0] <= 1) break;
    let r = Math.floor(Math.sqrt(heap[0]));
    while (r * r > heap[0]) r--;
    while ((r + 1) * (r + 1) <= heap[0]) r++;
    heap[0] = r; // replace the top, then sift it down
    down(0);
  }
  return heap.reduce((a, b) => a + b, 0);
};

module.exports = { pickGifts };
