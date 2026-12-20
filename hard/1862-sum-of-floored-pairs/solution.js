/**
 * @param {number[]} nums
 * @return {number}
 */
var sumOfFlooredPairs = function (nums) {
  const MOD = 1000000007;
  let top = 0;
  for (const x of nums) if (x > top) top = x;
  const count = new Array(top + 1).fill(0); // count[v]: how many numbers equal v
  for (const x of nums) count[x]++;
  const prefix = new Array(top + 1).fill(0); // prefix[v]: how many numbers are <= v
  prefix[0] = count[0];
  for (let v = 1; v <= top; v++) prefix[v] = prefix[v - 1] + count[v];
  let total = 0;
  for (let d = 1; d <= top; d++) {
    if (count[d] === 0) continue;
    // numbers in [k*d, (k+1)*d - 1] give floor(x / d) = k
    for (let k = 1; k * d <= top; k++) {
      const lo = k * d, hi = Math.min((k + 1) * d - 1, top);
      // count[d] * k * (range count) <= 1e5 * 1e5, safe as a double
      total = (total + count[d] * k * (prefix[hi] - prefix[lo - 1])) % MOD;
    }
  }
  return total;
};

module.exports = { sumOfFlooredPairs };
