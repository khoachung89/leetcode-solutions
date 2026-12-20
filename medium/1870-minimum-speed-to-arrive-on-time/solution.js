/**
 * @param {number[]} dist
 * @param {number} hour
 * @return {number}
 */
var minSpeedOnTime = function (dist, hour) {
  const limit = Math.round(hour * 100); // hour has at most two decimals: work in hundredths
  const n = dist.length;

  const onTime = (v) => {
    let whole = 0; // every train but the last waits for the next whole hour
    for (let i = 0; i < n - 1; i++) {
      whole += Math.ceil(dist[i] / v);
      if (whole * 100 >= limit) return false;
    }
    const rem = limit - whole * 100; // hundredths of an hour left for the last train
    // dist / v <= rem / 100; when rem * v passes 2^53 it is far above dist * 100 anyway
    return dist[n - 1] * 100 <= rem * v;
  };

  let lo = 1;
  let hi = 10000000;
  if (!onTime(hi)) return -1;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (onTime(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
};

module.exports = { minSpeedOnTime };
