/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number}
 */
var maximumSumSubsequence = function (nums, queries) {
  const MOD = 1000000007;
  let size = 1;
  while (size < nums.length) size *= 2;
  // f11: no restriction, f10: last excluded, f01: first excluded, f00: both excluded
  const f00 = new Float64Array(2 * size);
  const f01 = new Float64Array(2 * size);
  const f10 = new Float64Array(2 * size);
  const f11 = new Float64Array(2 * size);
  const pull = (i) => {
    const l = 2 * i;
    const r = l + 1;
    f00[i] = Math.max(f00[l] + f10[r], f01[l] + f00[r]);
    f01[i] = Math.max(f00[l] + f11[r], f01[l] + f01[r]);
    f10[i] = Math.max(f10[l] + f10[r], f11[l] + f00[r]);
    f11[i] = Math.max(f10[l] + f11[r], f11[l] + f01[r]);
  };
  nums.forEach((v, i) => {
    f11[size + i] = Math.max(v, 0);
  });
  for (let i = size - 1; i > 0; i--) pull(i);

  let total = 0;
  for (const [pos, value] of queries) {
    let i = size + pos;
    f11[i] = Math.max(value, 0);
    for (i >>= 1; i > 0; i >>= 1) pull(i);
    total = (total + f11[1]) % MOD;
  }
  return total;
};

module.exports = { maximumSumSubsequence };
