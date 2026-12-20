/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var maximizeXor = function (nums, queries) {
  const BITS = 30; // values are below 2^30
  const sorted = Int32Array.from(nums).sort();
  const order = queries.map((_, i) => i).sort((a, b) => queries[a][1] - queries[b][1]);
  // Binary trie in flat arrays: node 0 is the root, 0 also means "no child".
  const maxNodes = sorted.length * BITS + 1;
  const zero = new Int32Array(maxNodes);
  const one = new Int32Array(maxNodes);
  let size = 1;
  const ans = new Array(queries.length).fill(-1);
  let j = 0;
  for (const qi of order) {
    const [x, limit] = queries[qi];
    // Insert every number allowed by this query's limit.
    while (j < sorted.length && sorted[j] <= limit) {
      const v = sorted[j];
      let node = 0;
      for (let b = BITS - 1; b >= 0; b--) {
        const kids = (v >> b) & 1 ? one : zero;
        if (kids[node] === 0) kids[node] = size++;
        node = kids[node];
      }
      j++;
    }
    if (j === 0) continue; // no element is small enough
    let node = 0;
    let best = 0;
    for (let b = BITS - 1; b >= 0; b--) {
      // The opposite bit makes this XOR bit 1.
      const want = (x >> b) & 1 ? zero : one;
      const other = want === one ? zero : one;
      if (want[node] !== 0) {
        best |= 1 << b;
        node = want[node];
      } else {
        node = other[node];
      }
    }
    ans[qi] = best;
  }
  return ans;
};

module.exports = { maximizeXor };
