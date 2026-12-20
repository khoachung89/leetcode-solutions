/**
 * @param {number} n
 * @param {number[]} quantities
 * @return {number}
 */
var minimizedMaximum = function (n, quantities) {
  const storesNeeded = (cap) => {
    let stores = 0;
    for (const q of quantities) stores += Math.ceil(q / cap);
    return stores;
  };
  let lo = 1;
  let hi = Math.max(...quantities);
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (storesNeeded(mid) <= n) hi = mid; // mid works, try smaller
    else lo = mid + 1;
  }
  return lo;
};

module.exports = { minimizedMaximum };
