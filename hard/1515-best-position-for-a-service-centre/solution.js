/**
 * @param {number[][]} positions
 * @return {number}
 */
var getMinDistSum = function (positions) {
  const ITER = 100; // each round keeps 2/3 of the range

  const total = (x, y) => {
    let s = 0;
    for (const [px, py] of positions) s += Math.hypot(x - px, y - py);
    return s;
  };

  // For a fixed x the total distance is convex in y: ternary search it.
  const bestY = (x) => {
    let lo = 0, hi = 100;
    for (let it = 0; it < ITER; it++) {
      const m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3;
      if (total(x, m1) < total(x, m2)) hi = m2;
      else lo = m1;
    }
    return total(x, (lo + hi) / 2);
  };

  // The minimum over y of a convex function is still convex in x.
  let lo = 0, hi = 100;
  for (let it = 0; it < ITER; it++) {
    const m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3;
    if (bestY(m1) < bestY(m2)) hi = m2;
    else lo = m1;
  }
  return bestY((lo + hi) / 2);
};

module.exports = { getMinDistSum };
