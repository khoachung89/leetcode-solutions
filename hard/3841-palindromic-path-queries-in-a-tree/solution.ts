export function palindromePath(n: number, edges: number[][], s: string, queries: string[]): boolean[] {
  const adj: number[][] = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }
  let LOG = 1;
  while (1 << LOG < n) LOG++;
  const up: Int32Array[] = Array.from({ length: LOG }, () => new Int32Array(n));
  const depth = new Int32Array(n), tin = new Int32Array(n), tout = new Int32Array(n);
  // iterative DFS from root 0: parent, depth, Euler entry/exit times
  let timer = 0;
  const stack: [number, number, boolean][] = [[0, 0, false]];
  while (stack.length) {
    const [u, p, done] = stack.pop()!;
    if (done) {
      tout[u] = timer - 1;
      continue;
    }
    up[0][u] = p;
    tin[u] = timer++;
    stack.push([u, p, true]);
    for (const v of adj[u]) {
      if (v !== p) {
        depth[v] = depth[u] + 1;
        stack.push([v, u, false]);
      }
    }
  }
  for (let j = 1; j < LOG; j++) for (let v = 0; v < n; v++) up[j][v] = up[j - 1][up[j - 1][v]];

  const lca = (a: number, b: number): number => {
    if (depth[a] < depth[b]) [a, b] = [b, a];
    let diff = depth[a] - depth[b];
    for (let j = 0; diff; j++, diff >>= 1) if (diff & 1) a = up[j][a];
    if (a === b) return a;
    for (let j = LOG - 1; j >= 0; j--) {
      if (up[j][a] !== up[j][b]) {
        a = up[j][a];
        b = up[j][b];
      }
    }
    return up[0][a];
  };

  // Fenwick tree of XOR differences: point query at tin[x] = mask of root -> x path
  const fw = new Int32Array(n + 2);
  const add = (i: number, val: number): void => {
    for (i++; i <= n + 1; i += i & -i) fw[i] ^= val;
  };
  const query = (i: number): number => {
    let r = 0;
    for (i++; i > 0; i -= i & -i) r ^= fw[i];
    return r;
  };
  const toggleSubtree = (u: number, mask: number): void => {
    add(tin[u], mask);
    add(tout[u] + 1, mask);
  };
  const bit = (c: string): number => 1 << (c.charCodeAt(0) - 97);

  const chars = s.split("");
  for (let u = 0; u < n; u++) toggleSubtree(u, bit(chars[u]));

  const ans: boolean[] = [];
  for (const q of queries) {
    const parts = q.split(" ");
    if (parts[0] === "update") {
      const u = Number(parts[1]), c = parts[2];
      if (chars[u] !== c) {
        toggleSubtree(u, bit(chars[u]) ^ bit(c));
        chars[u] = c;
      }
    } else {
      const u = Number(parts[1]), v = Number(parts[2]);
      const w = lca(u, v);
      const mask = query(tin[u]) ^ query(tin[v]) ^ bit(chars[w]);
      ans.push((mask & (mask - 1)) === 0);
    }
  }
  return ans;
}
