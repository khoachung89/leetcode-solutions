/**
 * @param {number[]} instructions
 * @return {number}
 */
var createSortedArray = function (instructions) {
  const MOD = 1000000007;
  let size = 0;
  for (const x of instructions) if (x > size) size = x;
  const tree = new Int32Array(size + 1); // Fenwick tree over values 1..size
  const add = (i) => {
    for (; i <= size; i += i & -i) tree[i]++;
  };
  const prefix = (i) => {
    // how many inserted values are <= i
    let s = 0;
    for (; i > 0; i -= i & -i) s += tree[i];
    return s;
  };
  let cost = 0;
  for (let inserted = 0; inserted < instructions.length; inserted++) {
    const x = instructions[inserted];
    const less = prefix(x - 1);
    const greater = inserted - prefix(x);
    cost = (cost + Math.min(less, greater)) % MOD;
    add(x);
  }
  return cost;
};

module.exports = { createSortedArray };
