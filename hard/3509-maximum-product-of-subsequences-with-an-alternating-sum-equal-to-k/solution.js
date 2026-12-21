/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} limit
 * @return {number}
 */
var maxProduct = function (nums, k, limit) {
  let total = 0;
  for (const v of nums) total += v;
  if (Math.abs(k) > total) return -1; // the alternating sum can never get that far
  const over = limit + 1; // every product above limit collapses to this value
  const P = limit + 2;
  // state code = ((sum + total) * 2 + parity) * P + product; parity 1 means the next sign is minus
  let states = new Set();
  for (const v of nums) {
    const added = [((v + total) * 2 + 1) * P + Math.min(v, over)];
    for (const code of states) {
      const prod = code % P;
      const rest = Math.floor(code / P);
      const parity = rest & 1;
      const s = (rest >> 1) - total + (parity ? -v : v);
      let p = prod * v;
      if (p > limit) p = over;
      added.push(((s + total) * 2 + (parity ^ 1)) * P + p);
    }
    for (const c of added) states.add(c);
  }
  let best = -1;
  for (const code of states) {
    const prod = code % P;
    const s = (Math.floor(code / P) >> 1) - total;
    if (s === k && prod <= limit && prod > best) best = prod;
  }
  return best;
};

module.exports = { maxProduct };
