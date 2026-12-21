/**
 * @param {number[]} fruits
 * @param {number[]} baskets
 * @return {number}
 */
var numOfUnplacedFruits = function (fruits, baskets) {
  const n = baskets.length;
  let size = 1;
  while (size < n) size *= 2;
  const tree = new Array(2 * size).fill(0); // max segment tree; leaves hold capacities
  for (let i = 0; i < n; i++) tree[size + i] = baskets[i];
  for (let v = size - 1; v > 0; v--) tree[v] = Math.max(tree[2 * v], tree[2 * v + 1]);
  let unplaced = 0;
  for (const f of fruits) {
    if (tree[1] < f) {
      unplaced++;
      continue;
    }
    let v = 1;
    while (v < size) v = tree[2 * v] >= f ? 2 * v : 2 * v + 1; // leftmost leaf >= f
    tree[v] = 0; // basket used
    for (v >>= 1; v > 0; v >>= 1) tree[v] = Math.max(tree[2 * v], tree[2 * v + 1]);
  }
  return unplaced;
};

module.exports = { numOfUnplacedFruits };
