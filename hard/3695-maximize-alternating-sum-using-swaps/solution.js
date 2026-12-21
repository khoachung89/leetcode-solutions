/**
 * @param {number[]} nums
 * @param {number[][]} swaps
 * @return {number}
 */
var maxAlternatingSum = function (nums, swaps) {
  const n = nums.length;
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  for (const [a, b] of swaps) {
    const ra = find(a), rb = find(b);
    if (ra !== rb) parent[ra] = rb;
  }
  // Inside a component the values can be arranged in any order,
  // so its even positions take its largest values.
  const values = new Map();
  const evens = new Map();
  for (let i = 0; i < n; i++) {
    const r = find(i);
    if (!values.has(r)) values.set(r, []);
    values.get(r).push(nums[i]);
    if (i % 2 === 0) evens.set(r, (evens.get(r) || 0) + 1);
  }
  let total = 0;
  for (const [r, vals] of values) {
    vals.sort((a, b) => b - a);
    const e = evens.get(r) || 0;
    for (let i = 0; i < vals.length; i++) total += i < e ? vals[i] : -vals[i];
  }
  return total;
};

module.exports = { maxAlternatingSum };
