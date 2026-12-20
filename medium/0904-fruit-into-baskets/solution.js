/**
 * @param {number[]} fruits
 * @return {number}
 */
var totalFruit = function (fruits) {
  const count = new Map(); // fruit type -> how many in the window
  let left = 0;
  let best = 0;
  for (let right = 0; right < fruits.length; right++) {
    const f = fruits[right];
    count.set(f, (count.get(f) || 0) + 1);
    while (count.size > 2) { // three types: shrink from the left
      const g = fruits[left++];
      const c = count.get(g) - 1;
      if (c === 0) count.delete(g);
      else count.set(g, c);
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
};

module.exports = { totalFruit };
