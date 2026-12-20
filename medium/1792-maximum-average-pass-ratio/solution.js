/**
 * @param {number[][]} classes
 * @param {number} extraStudents
 * @return {number}
 */
var maxAverageRatio = function (classes, extraStudents) {
  // How much the ratio of a class rises if one passing student joins.
  const gain = (p, t) => (t - p) / (t * (t + 1));

  // Binary max-heap of [gain, pass, total].
  const heap = classes.map(([p, t]) => [gain(p, t), p, t]);
  const swap = (i, j) => {
    const tmp = heap[i];
    heap[i] = heap[j];
    heap[j] = tmp;
  };
  const siftDown = (i) => {
    const n = heap.length;
    for (;;) {
      let best = i;
      const l = 2 * i + 1;
      const r = l + 1;
      if (l < n && heap[l][0] > heap[best][0]) best = l;
      if (r < n && heap[r][0] > heap[best][0]) best = r;
      if (best === i) return;
      swap(i, best);
      i = best;
    }
  };
  for (let i = (heap.length >> 1) - 1; i >= 0; i--) siftDown(i);

  for (let s = 0; s < extraStudents; s++) {
    // Give the student to the class at the top, then fix its place.
    const top = heap[0];
    top[1]++;
    top[2]++;
    top[0] = gain(top[1], top[2]);
    siftDown(0);
  }

  let sum = 0;
  for (const [, p, t] of heap) sum += p / t;
  return sum / classes.length;
};

module.exports = { maxAverageRatio };
