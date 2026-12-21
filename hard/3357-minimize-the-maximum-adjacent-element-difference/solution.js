/**
 * @param {number[]} nums
 * @return {number}
 */
var minDifference = function (nums) {
  const n = nums.length;
  let base = 0; // largest gap between two known neighbours
  let loV = Infinity, hiV = 0; // smallest / largest known value next to a -1
  for (let i = 0; i + 1 < n; i++) {
    const a = nums[i], b = nums[i + 1];
    if ((a === -1) !== (b === -1)) {
      const v = Math.max(a, b);
      loV = Math.min(loV, v);
      hiV = Math.max(hiV, v);
    } else if (a !== -1) {
      base = Math.max(base, Math.abs(a - b));
    }
  }
  if (hiV === 0) return base; // no known value touches a -1

  // runs of -1: [left known value or -1, right known value or -1, length]
  const runs = [];
  for (let i = 0; i < n; ) {
    if (nums[i] !== -1) { i++; continue; }
    let j = i;
    while (j < n && nums[j] === -1) j++;
    runs.push([i > 0 ? nums[i - 1] : -1, j < n ? nums[j] : -1, j - i]);
    i = j;
  }

  const feasible = (d) => {
    const pair = [loV + d, hiV - d]; // the best pair for a bound d
    for (const [a, b, len] of runs) {
      if (a === -1 && b === -1) continue;
      if (a === -1 || b === -1) {
        const v = a === -1 ? b : a;
        if (Math.min(Math.abs(v - pair[0]), Math.abs(v - pair[1])) > d) return false;
        continue;
      }
      let ok = false;
      for (const z1 of pair) {
        for (const z2 of pair) {
          if (len === 1 && z1 !== z2) continue;
          if (Math.abs(a - z1) <= d && Math.abs(b - z2) <= d && Math.abs(z1 - z2) <= d) ok = true;
        }
      }
      if (!ok) return false;
    }
    return true;
  };

  let lo = base, hi = Math.max(base, hiV - loV);
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (feasible(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
};

module.exports = { minDifference };
