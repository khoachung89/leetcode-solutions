/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} nums
 * @return {number}
 */
var sumOfAncestors = function (n, edges, nums) {
  // smallest prime factor sieve, then the square-free kernel of each value:
  // a * b is a perfect square exactly when a and b have the same kernel
  const m = Math.max(...nums);
  const spf = Array.from({ length: m + 1 }, (_, i) => i);
  for (let i = 2; i * i <= m; i++) {
    if (spf[i] !== i) continue;
    for (let j = i * i; j <= m; j += i) if (spf[j] === j) spf[j] = i;
  }
  const kernel = (x) => {
    let k = 1;
    while (x > 1) {
      const p = spf[x];
      let e = 0;
      while (x % p === 0) {
        x /= p;
        e ^= 1;
      }
      if (e) k *= p;
    }
    return k;
  };
  const key = nums.map(kernel);
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }

  const count = new Array(m + 1).fill(0); // kernel -> nodes with it on the current root path
  let total = 0;
  // iterative DFS: [node, parent, entering?]
  const stack = [[0, -1, true]];
  while (stack.length) {
    const [u, parent, entering] = stack.pop();
    const k = key[u];
    if (!entering) {
      count[k]--;
      continue;
    }
    total += count[k]; // ancestors with the same kernel
    count[k]++;
    stack.push([u, parent, false]);
    for (const v of adj[u]) if (v !== parent) stack.push([v, u, true]);
  }
  return total;
};

module.exports = { sumOfAncestors };
