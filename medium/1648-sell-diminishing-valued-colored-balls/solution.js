/**
 * @param {number[]} inventory
 * @param {number} orders
 * @return {number}
 */
var maxProfit = function (inventory, orders) {
  const MOD = 1000000007n;
  // balls sold if every color is sold down to value t (fits in a double: <= 1e14)
  const soldAbove = (t) => {
    let s = 0;
    for (const x of inventory) if (x > t) s += x - t;
    return s;
  };
  let lo = 0;
  let hi = Math.max(...inventory);
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (soldAbove(mid) <= orders) hi = mid;
    else lo = mid + 1;
  }
  const t = lo;
  let profit = 0n;
  let sold = 0;
  for (const x of inventory) {
    if (x > t) {
      profit += (BigInt(x + t + 1) * BigInt(x - t)) / 2n; // values t+1 .. x
      sold += x - t;
    }
  }
  profit += BigInt(orders - sold) * BigInt(t); // remaining balls are each worth t
  return Number(profit % MOD);
};

module.exports = { maxProfit };
