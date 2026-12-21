/**
 * @param {number[]} points
 * @param {number} m
 * @return {number}
 */
var maxScore = function (points, m) {
  const n = points.length;
  const can = (low) => {
    let moves = m, carry = 0; // carry: visits index i already got from the back-and-forth at i - 1
    for (let i = 0; i < n; i++) {
      const p = points[i];
      let need = Math.floor((low + p - 1) / p) - carry;
      if (i === n - 1 && need <= 0) break; // the last index is already covered
      need = Math.max(need, 1); // we must step onto i to move on
      moves -= 2 * need - 1; // step in once, then need - 1 trips i -> i+1 -> i
      if (moves < 0) return false;
      carry = need - 1;
    }
    return true;
  };
  let minP = Infinity;
  for (const p of points) minP = Math.min(minP, p);
  let lo = 0, hi = Math.floor((m + 1) / 2) * minP;
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo + 1) / 2);
    if (can(mid)) lo = mid;
    else hi = mid - 1;
  }
  return lo;
};

module.exports = { maxScore };
