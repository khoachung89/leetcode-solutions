/**
 * @param {number[][]} points
 * @param {number} k
 * @return {number[][]}
 */
var kClosest = function (points, k) {
  // Quickselect on squared distance: afterwards the k closest points sit in pts[0..k-1].
  const pts = points.slice();
  const dist = (p) => p[0] * p[0] + p[1] * p[1];
  const swap = (a, b) => {
    const t = pts[a];
    pts[a] = pts[b];
    pts[b] = t;
  };
  let lo = 0;
  let hi = pts.length - 1;
  while (lo < hi) {
    swap(lo + Math.floor(Math.random() * (hi - lo + 1)), hi);
    const pivot = dist(pts[hi]);
    let store = lo;
    for (let i = lo; i < hi; i++) {
      if (dist(pts[i]) < pivot) swap(i, store++);
    }
    swap(store, hi);
    if (store === k - 1) break;
    if (store < k - 1) lo = store + 1;
    else hi = store - 1;
  }
  return pts.slice(0, k);
};

module.exports = { kClosest };
