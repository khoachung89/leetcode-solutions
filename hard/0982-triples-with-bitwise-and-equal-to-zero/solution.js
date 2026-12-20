/**
 * @param {number[]} nums
 * @return {number}
 */
var countTriplets = function (nums) {
  const BITS = 16;
  const SIZE = 1 << BITS;
  const FULL = SIZE - 1;

  // pair[m] = number of ordered pairs (i, j) with nums[i] & nums[j] == m.
  const pair = new Int32Array(SIZE);
  for (const a of nums) for (const b of nums) pair[a & b]++;

  // sub[s] = number of k with nums[k] a submask of s (sum over subsets, one bit at a time).
  const sub = new Int32Array(SIZE);
  for (const x of nums) sub[x]++;
  for (let bit = 0; bit < BITS; bit++) {
    const step = 1 << bit;
    for (let mask = 0; mask < SIZE; mask++) {
      if (mask & step) sub[mask] += sub[mask ^ step];
    }
  }

  // nums[k] & m == 0  <=>  nums[k] is a submask of the complement of m.
  let total = 0;
  for (let m = 0; m < SIZE; m++) {
    if (pair[m]) total += pair[m] * sub[FULL ^ m];
  }
  return total;
};

module.exports = { countTriplets };
