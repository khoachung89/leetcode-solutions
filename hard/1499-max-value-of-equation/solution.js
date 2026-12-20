/**
 * @param {number[][]} points
 * @param {number} k
 * @return {number}
 */
var findMaxValueOfEquation = function (points, k) {
  // For i < j the value is (yj + xj) + (yi - xi); keep candidates i in a deque
  // with decreasing yi - xi and drop those whose x is more than k behind.
  const dq = []; // [yi - xi, xi]
  let head = 0;
  let best = -Infinity;
  for (const [x, y] of points) {
    while (head < dq.length && x - dq[head][1] > k) head++;
    if (head < dq.length) best = Math.max(best, dq[head][0] + y + x);
    while (dq.length > head && dq[dq.length - 1][0] <= y - x) dq.pop();
    dq.push([y - x, x]);
  }
  return best;
};

module.exports = { findMaxValueOfEquation };
