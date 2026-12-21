/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {string} label
 * @return {number}
 */
var maxLen = function (n, edges, label) {
  const adj = Array.from({ length: n }, () => []);
  // nbr[v * 26 + c] = bitmask of neighbours of v whose label is letter c
  const nbr = new Int32Array(n * 26);
  const lab = Array.from(label, (ch) => ch.charCodeAt(0) - 97);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
    nbr[u * 26 + lab[v]] |= 1 << v;
    nbr[v * 26 + lab[u]] |= 1 << u;
  }
  const popcount = (x) => {
    let c = 0;
    while (x) {
      x &= x - 1;
      c++;
    }
    return c;
  };

  // State: (visited mask, end u, end v) with u <= v. The path read from u to v
  // is a palindrome; extend both ends at once with two equal labels.
  const seen = new Uint8Array((1 << n) * n * n);
  const stack = [];
  let best = 1;
  const add = (mask, u, v) => {
    if (u > v) [u, v] = [v, u];
    const key = (mask * n + u) * n + v;
    if (!seen[key]) {
      seen[key] = 1;
      stack.push(mask, u, v);
    }
  };

  for (let u = 0; u < n; u++) add(1 << u, u, u); // odd length: a single centre node
  for (const [u, v] of edges) {
    if (lab[u] === lab[v]) {
      best = 2;
      add((1 << u) | (1 << v), u, v); // even length: a centre edge
    }
  }

  while (stack.length > 0 && best < n) {
    const v = stack.pop(), u = stack.pop(), mask = stack.pop();
    const length = popcount(mask);
    if (length > best) best = length;
    for (const a of adj[u]) {
      if ((mask >> a) & 1) continue;
      let cand = nbr[v * 26 + lab[a]] & ~mask & ~(1 << a);
      while (cand) {
        const low = cand & -cand;
        cand ^= low;
        add(mask | (1 << a) | low, a, 31 - Math.clz32(low));
      }
    }
  }
  return best;
};

module.exports = { maxLen };
