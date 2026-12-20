/**
 * @param {number[]} nums
 * @return {number}
 */
var countDifferentSubsequenceGCDs = function (nums) {
  let mx = 0;
  for (const x of nums) if (x > mx) mx = x;
  const present = new Uint8Array(mx + 1);
  for (const x of nums) present[x] = 1;
  const gcd = (a, b) => {
    while (b) [a, b] = [b, a % b];
    return a;
  };
  let count = 0;
  for (let g = 1; g <= mx; g++) {
    // g is achievable iff the gcd of all present multiples of g equals g.
    let cur = 0;
    for (let m = g; m <= mx; m += g) {
      if (present[m]) {
        cur = gcd(cur, m);
        if (cur === g) {
          count++;
          break;
        }
      }
    }
  }
  return count;
};

module.exports = { countDifferentSubsequenceGCDs };
