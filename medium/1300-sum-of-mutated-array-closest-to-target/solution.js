/**
 * @param {number[]} arr
 * @param {number} target
 * @return {number}
 */
var findBestValue = function (arr, target) {
  const a = [...arr].sort((x, y) => x - y);
  const n = a.length;
  let remaining = target; // target minus the values below the cap, which stay as they are
  for (let i = 0; i < n; i++) {
    const cnt = n - i; // a[i..] would all be replaced by the cap
    if (a[i] * cnt >= remaining) {
      // The cap lies in [a[i-1], a[i]]: the best real value is remaining / cnt.
      let v = Math.floor(remaining / cnt);
      // Round to the closer integer; on a tie keep the smaller one.
      if (remaining - v * cnt > (v + 1) * cnt - remaining) v++;
      return v;
    }
    remaining -= a[i];
  }
  // Even with no cutting the sum is below target: the largest value is best.
  return a[n - 1];
};

module.exports = { findBestValue };
