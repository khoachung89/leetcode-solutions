/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
var countPaths = function (n, edges) {
  // Sieve of Eratosthenes over the labels 1..n.
  const isPrime = new Array(n + 1).fill(true);
  isPrime[0] = false;
  isPrime[1] = false;
  for (let p = 2; p * p <= n; p++) {
    if (isPrime[p]) for (let q = p * p; q <= n; q += p) isPrime[q] = false;
  }

  // Union-find over non-prime nodes joined by non-prime edges.
  const parent = Array.from({ length: n + 1 }, (_, i) => i);
  const size = new Array(n + 1).fill(1);
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };

  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
    if (!isPrime[u] && !isPrime[v]) {
      let a = find(u);
      let b = find(v);
      if (a !== b) {
        if (size[a] < size[b]) [a, b] = [b, a];
        parent[b] = a;
        size[a] += size[b];
      }
    }
  }

  let total = 0; // below n^2 / 2, exact in a double
  for (let p = 2; p <= n; p++) {
    if (!isPrime[p]) continue;
    let seen = 0; // non-prime nodes in the branches of p handled so far
    for (const v of adj[p]) {
      if (isPrime[v]) continue;
      const s = size[find(v)];
      total += s * (seen + 1);
      seen += s;
    }
  }
  return total;
};

module.exports = { countPaths };
