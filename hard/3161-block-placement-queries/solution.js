/**
 * @param {number[][]} queries
 * @return {boolean[]}
 */
var getResults = function (queries) {
  let size = 0;
  for (const q of queries) size = Math.max(size, q[1] + 1);
  const isObstacle = new Uint8Array(size);
  isObstacle[0] = 1; // virtual obstacle at 0
  for (const q of queries) if (q[0] === 1) isObstacle[q[1]] = 1;

  // doubly linked list over the final obstacles
  const prv = new Int32Array(size).fill(-1);
  const nxt = new Int32Array(size).fill(-1);
  let last = 0;
  for (let p = 1; p < size; p++) {
    if (isObstacle[p]) {
      prv[p] = last;
      nxt[last] = p;
      last = p;
    }
  }

  // max segment tree: at obstacle p, the gap p - previous obstacle
  const tree = new Int32Array(2 * size);
  for (let p = 1; p < size; p++) if (isObstacle[p]) tree[size + p] = p - prv[p];
  for (let i = size - 1; i > 0; i--) tree[i] = Math.max(tree[2 * i], tree[2 * i + 1]);
  const update = (i, value) => {
    i += size;
    tree[i] = value;
    for (i >>= 1; i > 0; i >>= 1) tree[i] = Math.max(tree[2 * i], tree[2 * i + 1]);
  };
  const query = (lo, hi) => {
    let best = 0;
    for (lo += size, hi += size + 1; lo < hi; lo >>= 1, hi >>= 1) {
      if (lo & 1) best = Math.max(best, tree[lo++]);
      if (hi & 1) best = Math.max(best, tree[--hi]);
    }
    return best;
  };

  // union-find to the left: find(x) = largest active obstacle <= x
  const parent = new Int32Array(size);
  for (let p = 0; p < size; p++) parent[p] = isObstacle[p] ? p : p - 1;
  const find = (x) => {
    let root = x;
    while (parent[root] !== root) root = parent[root];
    while (parent[x] !== root) {
      const up = parent[x];
      parent[x] = root;
      x = up;
    }
    return root;
  };

  const answers = [];
  for (let i = queries.length - 1; i >= 0; i--) {
    const q = queries[i];
    if (q[0] === 1) {
      const p = q[1];
      const a = prv[p];
      const b = nxt[p];
      update(p, 0);
      nxt[a] = b;
      if (b !== -1) {
        prv[b] = a;
        update(b, b - a);
      }
      parent[p] = p - 1;
    } else {
      const x = q[1];
      const left = find(x);
      answers.push(Math.max(query(0, left), x - left) >= q[2]);
    }
  }
  return answers.reverse();
};

module.exports = { getResults };
