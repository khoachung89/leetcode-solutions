/**
 * @param {number} n
 * @return {number}
 */
var nthUglyNumber = function (n) {
  const ugly = new Array(n).fill(1);
  let i2 = 0, i3 = 0, i5 = 0; // next element to multiply by 2, 3, 5
  for (let k = 1; k < n; k++) {
    const c2 = ugly[i2] * 2, c3 = ugly[i3] * 3, c5 = ugly[i5] * 5;
    const next = Math.min(c2, c3, c5);
    ugly[k] = next;
    // advance every pointer that produced next, so duplicates are skipped
    if (next === c2) i2++;
    if (next === c3) i3++;
    if (next === c5) i5++;
  }
  return ugly[n - 1];
};

module.exports = { nthUglyNumber };
