/**
 * @param {number[]} piles
 * @param {number} h
 * @return {number}
 */
var minEatingSpeed = function (piles, h) {
  const hours = (speed) => {
    let total = 0;
    for (const p of piles) total += Math.ceil(p / speed);
    return total;
  };
  // The hours needed only shrink as speed grows, so binary search the first speed that fits.
  let lo = 1;
  let hi = Math.max(...piles);
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (hours(mid) <= h) hi = mid;
    else lo = mid + 1;
  }
  return lo;
};

module.exports = { minEatingSpeed };
