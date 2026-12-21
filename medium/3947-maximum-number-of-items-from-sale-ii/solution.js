/**
 * @param {number[][]} items
 * @param {number} budget
 * @return {number}
 */
var maximumSaleItems = function (items, budget) {
  let maxF = 0, m = Infinity;
  for (const [f, p] of items) {
    maxF = Math.max(maxF, f);
    m = Math.min(m, p); // a plain copy (worth 1) is best bought at this price
  }
  const cnt = new Array(maxF + 1).fill(0);
  for (const [f] of items) cnt[f]++;
  // the first d_i copies of item i are "double" (worth 2); a double costing >= 2m
  // is never better than two plain copies, so keep only the cheaper ones
  const groups = [];
  for (const [f, p] of items) {
    let d = -1;
    for (let x = f; x <= maxF; x += f) d += cnt[x];
    if (d > 0 && p < 2 * m) groups.push([p, d]);
  }
  groups.sort((a, b) => a[0] - b[0]);
  // take the cheapest doubles while they fit (all values stay below 2^53)
  let rem = budget, doubles = 0, allTaken = true;
  for (const [p, d] of groups) {
    const t = Math.min(d, Math.floor(rem / p));
    doubles += t;
    rem -= t * p;
    if (t < d) {
      allTaken = false;
      break;
    }
  }
  if (allTaken) return 2 * doubles + Math.floor(rem / m); // fill up with plain copies
  return 2 * doubles + (rem >= m ? 1 : 0); // budget ran out inside the doubles
};

module.exports = { maximumSaleItems };
