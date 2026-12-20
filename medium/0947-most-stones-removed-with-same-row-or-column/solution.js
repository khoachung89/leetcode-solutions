/**
 * @param {number[][]} stones
 * @return {number}
 */
var removeStones = function (stones) {
  // Union-find over "line" nodes: row r is r, column c is ~c (a negative key),
  // so rows and columns never collide. Each stone joins its row and column.
  const parent = new Map();
  const find = (x) => {
    while (parent.get(x) !== x) {
      parent.set(x, parent.get(parent.get(x))); // path halving
      x = parent.get(x);
    }
    return x;
  };
  let components = 0;
  for (const [r, c] of stones) {
    for (const key of [r, ~c]) {
      if (!parent.has(key)) {
        parent.set(key, key);
        components++;
      }
    }
    const a = find(r);
    const b = find(~c);
    if (a !== b) {
      parent.set(a, b);
      components--;
    }
  }
  // Each connected group of k stones can be reduced to a single stone.
  return stones.length - components;
};

module.exports = { removeStones };
