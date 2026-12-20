/**
 * @param {number[]} arr
 * @return {number}
 */
var minSetSize = function (arr) {
  const count = new Map();
  for (const x of arr) count.set(x, (count.get(x) || 0) + 1);
  const freqs = [...count.values()].sort((a, b) => b - a);
  let removed = 0, chosen = 0;
  for (const f of freqs) {
    removed += f;
    chosen++;
    if (2 * removed >= arr.length) break;
  }
  return chosen;
};

module.exports = { minSetSize };
