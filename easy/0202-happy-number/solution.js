/**
 * @param {number} n
 * @return {boolean}
 */
var isHappy = function (n) {
  const step = (x) => {
    let total = 0;
    while (x > 0) {
      const d = x % 10;
      total += d * d;
      x = Math.floor(x / 10);
    }
    return total;
  };

  // Floyd's cycle detection: the sequence either reaches 1 or loops forever.
  let slow = n;
  let fast = step(n);
  while (fast !== 1 && slow !== fast) {
    slow = step(slow);
    fast = step(step(fast));
  }
  return fast === 1;
};

module.exports = { isHappy };
