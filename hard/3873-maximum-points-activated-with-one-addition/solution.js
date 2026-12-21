/**
 * @param {number[][]} points
 * @return {number}
 */
var maxActivated = function (points) {
  // one union-find node per distinct x (a column) and per distinct y (a row)
  const xs = new Map();
  const ys = new Map();
  const parent = [];
  const node = (map, key) => {
    let id = map.get(key);
    if (id === undefined) {
      id = parent.length;
      parent.push(id);
      map.set(key, id);
    }
    return id;
  };
  const find = (a) => {
    while (parent[a] !== a) {
      parent[a] = parent[parent[a]];
      a = parent[a];
    }
    return a;
  };
  for (const [x, y] of points) {
    const a = find(node(xs, x));
    const b = find(node(ys, y));
    if (a !== b) parent[a] = b;
  }
  const size = new Map();
  for (const [x] of points) {
    const root = find(xs.get(x));
    size.set(root, (size.get(root) || 0) + 1);
  }
  // the new point lights the component of its column and the component of its row
  const top = [...size.values()].sort((p, q) => q - p);
  return top[0] + (top.length > 1 ? top[1] : 0) + 1;
};

module.exports = { maxActivated };
