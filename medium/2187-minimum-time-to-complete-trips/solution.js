/**
 * @param {number[]} time
 * @param {number} totalTrips
 * @return {number}
 */
var minimumTime = function (time, totalTrips) {
  const enough = (t) => {
    let trips = 0;
    for (const x of time) {
      trips += Math.floor(t / x);
      if (trips >= totalTrips) return true;
    }
    return false;
  };
  let lo = 1;
  let hi = time.reduce((a, b) => Math.min(a, b)) * totalTrips;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (enough(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
};

module.exports = { minimumTime };
