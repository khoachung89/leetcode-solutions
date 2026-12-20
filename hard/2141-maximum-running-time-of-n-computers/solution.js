/**
 * @param {number} n
 * @param {number[]} batteries
 * @return {number}
 */
var maxRunTime = function (n, batteries) {
  const b = [...batteries].sort((x, y) => x - y);
  let total = b.reduce((s, x) => s + x, 0);
  let last = b.length - 1;
  // A battery larger than the fair share can only power one computer the
  // whole time: give it a computer of its own and drop both.
  while (b[last] > Math.floor(total / n)) {
    total -= b[last--];
    n--;
  }
  return Math.floor(total / n);
};

module.exports = { maxRunTime };
