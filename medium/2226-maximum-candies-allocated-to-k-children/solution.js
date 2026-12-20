/**
 * @param {number[]} candies
 * @param {number} k
 * @return {number}
 */
var maximumCandies = function (candies, k) {
  // How many children can get a pile of `size` candies?
  const enough = (size) => {
    let count = 0;
    for (const c of candies) {
      count += Math.floor(c / size);
      if (count >= k) return true;
    }
    return false;
  };
  let lo = 0, hi = Math.max(...candies); // answer lies in [lo, hi]; 0 is always feasible
  while (lo < hi) {
    const mid = Math.floor((lo + hi + 1) / 2); // round up so the loop always shrinks
    if (enough(mid)) lo = mid;
    else hi = mid - 1;
  }
  return lo;
};

module.exports = { maximumCandies };
