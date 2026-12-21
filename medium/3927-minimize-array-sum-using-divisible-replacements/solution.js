/**
 * @param {number[]} nums
 * @return {number}
 */
var minArraySum = function (nums) {
  const top = Math.max(...nums);
  const present = new Uint8Array(top + 1);
  for (const x of nums) present[x] = 1;
  const best = new Int32Array(top + 1); // smallest value of nums that divides m
  for (let d = 1; d <= top; d++) {
    if (!present[d]) continue;
    for (let m = d; m <= top; m += d) if (best[m] === 0) best[m] = d;
  }
  let sum = 0;
  for (const x of nums) sum += best[x];
  return sum;
};

module.exports = { minArraySum };
