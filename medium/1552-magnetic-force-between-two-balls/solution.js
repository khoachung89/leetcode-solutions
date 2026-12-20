/**
 * @param {number[]} position
 * @param {number} m
 * @return {number}
 */
var maxDistance = function (position, m) {
  const pos = [...position].sort((a, b) => a - b);
  const fits = (gap) => {
    // greedily place balls as far left as allowed
    let placed = 1;
    let last = pos[0];
    for (let i = 1; i < pos.length; i++) {
      if (pos[i] - last >= gap) {
        placed++;
        last = pos[i];
        if (placed === m) return true;
      }
    }
    return placed >= m;
  };
  let lo = 1;
  let hi = Math.floor((pos[pos.length - 1] - pos[0]) / (m - 1));
  while (lo < hi) {
    const mid = Math.floor((lo + hi + 1) / 2);
    if (fits(mid)) lo = mid;
    else hi = mid - 1;
  }
  return lo;
};

module.exports = { maxDistance };
