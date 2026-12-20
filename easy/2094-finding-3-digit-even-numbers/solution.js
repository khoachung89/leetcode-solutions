/**
 * @param {number[]} digits
 * @return {number[]}
 */
var findEvenNumbers = function (digits) {
  const have = new Array(10).fill(0);
  for (const d of digits) have[d]++;
  const result = [];
  // Try every candidate instead of every arrangement of the digits.
  for (let num = 100; num < 1000; num += 2) {
    const need = new Array(10).fill(0);
    need[Math.floor(num / 100)]++;
    need[Math.floor(num / 10) % 10]++;
    need[num % 10]++;
    let ok = true;
    for (let d = 0; d < 10 && ok; d++) if (need[d] > have[d]) ok = false;
    if (ok) result.push(num);
  }
  return result;
};

module.exports = { findEvenNumbers };
