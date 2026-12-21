/**
 * @param {number[]} digits
 * @return {number}
 */
var totalNumbers = function (digits) {
  const have = new Array(10).fill(0);
  for (const d of digits) have[d]++;
  let count = 0;
  for (let num = 100; num < 1000; num += 2) {
    const need = new Array(10).fill(0);
    need[Math.floor(num / 100)]++;
    need[Math.floor(num / 10) % 10]++;
    need[num % 10]++;
    if (need.every((c, d) => have[d] >= c)) count++;
  }
  return count;
};

module.exports = { totalNumbers };
