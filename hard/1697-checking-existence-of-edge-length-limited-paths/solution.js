/**
 * @param {number} n
 * @param {number[][]} edgeList
 * @param {number[][]} queries
 * @return {boolean[]}
 */
var distanceLimitedPathsExist = function (n, edgeList, queries) {
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]]; // path halving
      x = parent[x];
    }
    return x;
  };
  const edges = [...edgeList].sort((a, b) => a[2] - b[2]);
  const order = queries.map((_, i) => i).sort((a, b) => queries[a][2] - queries[b][2]);
  const answer = new Array(queries.length).fill(false);
  let e = 0;
  for (const qi of order) {
    const [p, q, limit] = queries[qi];
    // Add every edge strictly shorter than this query's limit.
    while (e < edges.length && edges[e][2] < limit) {
      const ru = find(edges[e][0]);
      const rv = find(edges[e][1]);
      if (ru !== rv) parent[ru] = rv;
      e++;
    }
    answer[qi] = find(p) === find(q);
  }
  return answer;
};

module.exports = { distanceLimitedPathsExist };
