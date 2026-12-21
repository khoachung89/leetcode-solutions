/**
 * @param {number[]} pizzas
 * @return {number}
 */
var maxWeight = function (pizzas) {
  const a = [...pizzas].sort((x, y) => x - y);
  const days = a.length / 4;
  const odd = Math.ceil(days / 2);
  const even = Math.floor(days / 2);
  let idx = a.length - 1;
  let total = 0;
  for (let d = 0; d < odd; d++) total += a[idx--]; // odd days: the heaviest counts
  for (let d = 0; d < even; d++) {                 // even days: the second heaviest counts
    idx--;
    total += a[idx--];
  }
  return total;
};

module.exports = { maxWeight };
