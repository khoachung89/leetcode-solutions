/**
 * @param {number[]} nums
 * @param {number} threshold
 * @return {number}
 */
var countComponents = function (nums, threshold) {
  const parent = new Int32Array(threshold + 1);
  for (let i = 0; i <= threshold; i++) parent[i] = i;
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  let big = 0;
  for (const x of nums) {
    if (x > threshold) {
      big++; // lcm with anything is at least x, so it stays alone
      continue;
    }
    const rx = find(x);
    for (let mult = 2 * x; mult <= threshold; mult += x) {
      const rm = find(mult);
      if (rm !== rx) parent[rm] = rx;
    }
  }
  const roots = new Set();
  for (const x of nums) if (x <= threshold) roots.add(find(x));
  return big + roots.size;
};

module.exports = { countComponents };
