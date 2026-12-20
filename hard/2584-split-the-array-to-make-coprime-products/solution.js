/**
 * @param {number[]} nums
 * @return {number}
 */
var findValidSplit = function (nums) {
  const primeFactors = (x) => {
    const ps = [];
    for (let p = 2; p * p <= x; p++) {
      if (x % p === 0) {
        ps.push(p);
        while (x % p === 0) x /= p;
      }
    }
    if (x > 1) ps.push(x);
    return ps;
  };

  const factors = nums.map(primeFactors);
  const last = new Map(); // prime -> last index whose value it divides
  factors.forEach((ps, i) => ps.forEach((p) => last.set(p, i)));

  let reach = 0; // every prime seen so far stops appearing at or before this index
  for (let i = 0; i < nums.length - 1; i++) {
    for (const p of factors[i]) reach = Math.max(reach, last.get(p));
    if (reach === i) return i;
  }
  return -1;
};

module.exports = { findValidSplit };
