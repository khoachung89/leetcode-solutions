/**
 * @param {number[][]} items
 * @param {number} k
 * @return {number}
 */
var findMaximumElegance = function (items, k) {
  const sorted = [...items].sort((a, b) => b[0] - a[0]);
  const seen = new Set();
  const spare = []; // profits of chosen items whose category was already covered; smallest on top
  let total = 0;
  for (let i = 0; i < k; i++) {
    const [profit, cat] = sorted[i];
    total += profit;
    if (seen.has(cat)) spare.push(profit);
    else seen.add(cat);
  }
  let best = total + seen.size * seen.size;
  for (let i = k; i < sorted.length; i++) {
    if (spare.length === 0) break; // every chosen item is the only one of its category
    const [profit, cat] = sorted[i];
    if (seen.has(cat)) continue; // a new item of a known category cannot raise the distinct count
    // Swap the cheapest duplicate for this new category.
    total += profit - spare.pop();
    seen.add(cat);
    best = Math.max(best, total + seen.size * seen.size);
  }
  return best;
};

module.exports = { findMaximumElegance };
