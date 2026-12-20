/**
 * @param {number[]} parent
 * @param {string} s
 * @return {number}
 */
var countPalindromePaths = function (parent, s) {
  const n = parent.length;
  const children = Array.from({ length: n }, () => []);
  for (let v = 1; v < n; v++) children[parent[v]].push(v);
  // mask[v] = parity of each letter on the path root -> v
  const mask = new Array(n).fill(0);
  const order = [0];
  for (let i = 0; i < order.length; i++) {
    // BFS: parents are handled before their children
    const u = order[i];
    for (const v of children[u]) {
      mask[v] = mask[u] ^ (1 << (s.charCodeAt(v) - 97));
      order.push(v);
    }
  }
  const seen = new Map();
  let result = 0;
  for (const m of mask) {
    // Pair with earlier nodes whose mask differs in at most one bit.
    result += seen.get(m) || 0;
    for (let b = 0; b < 26; b++) result += seen.get(m ^ (1 << b)) || 0;
    seen.set(m, (seen.get(m) || 0) + 1);
  }
  return result;
};

module.exports = { countPalindromePaths };
