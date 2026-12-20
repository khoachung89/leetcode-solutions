/**
 * @param {number[]} nums
 * @param {number[]} quantity
 * @return {boolean}
 */
var canDistribute = function (nums, quantity) {
  const m = quantity.length;
  const size = 1 << m;
  const full = size - 1;
  // need[mask] = total quantity of the customers in mask
  const need = new Array(size).fill(0);
  for (let mask = 1; mask < size; mask++) {
    const low = mask & -mask;
    need[mask] = need[mask ^ low] + quantity[31 - Math.clz32(low)];
  }
  const freq = new Map();
  for (const v of nums) freq.set(v, (freq.get(v) || 0) + 1);
  // only the m largest counts can matter (each customer uses one value)
  const counts = [...freq.values()].sort((p, q) => q - p).slice(0, m);

  // ok[mask]: the customers in mask can be served by the counts used so far
  let ok = new Uint8Array(size);
  ok[0] = 1;
  for (const c of counts) {
    const newOk = ok.slice();
    for (let mask = 1; mask < size; mask++) {
      if (newOk[mask]) continue;
      for (let sub = mask; sub > 0; sub = (sub - 1) & mask) {
        // give the customers in sub to this value
        if (need[sub] <= c && ok[mask ^ sub]) {
          newOk[mask] = 1;
          break;
        }
      }
    }
    ok = newOk;
    if (ok[full]) return true;
  }
  return ok[full] === 1;
};

module.exports = { canDistribute };
