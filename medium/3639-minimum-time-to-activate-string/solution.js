/**
 * @param {string} s
 * @param {number[]} order
 * @param {number} k
 * @return {number}
 */
var minTime = function (s, order, k) {
  const n = s.length;
  const total = (n * (n + 1)) / 2;
  if (total < k) return -1;

  const validCount = (t) => {
    const star = new Uint8Array(n);
    for (let i = 0; i <= t; i++) star[order[i]] = 1;
    let free = 0; // substrings with no star
    let run = 0;
    for (let i = 0; i < n; i++) {
      if (star[i]) run = 0;
      else free += ++run;
    }
    return total - free;
  };

  let lo = 0, hi = n - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (validCount(mid) >= k) hi = mid;
    else lo = mid + 1;
  }
  return lo;
};

module.exports = { minTime };
