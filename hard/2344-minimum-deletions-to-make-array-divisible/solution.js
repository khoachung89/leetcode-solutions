/**
 * @param {number[]} nums
 * @param {number[]} numsDivide
 * @return {number}
 */
var minOperations = function (nums, numsDivide) {
  const gcd = (a, b) => {
    while (b) [a, b] = [b, a % b];
    return a;
  };
  let g = 0;
  for (const x of numsDivide) g = gcd(g, x);
  // the smallest kept element must divide g; pick the smallest such value
  let best = Infinity;
  for (const x of nums) if (g % x === 0 && x < best) best = x;
  if (best === Infinity) return -1;
  let count = 0;
  for (const x of nums) if (x < best) count++;
  return count;
};

module.exports = { minOperations };
