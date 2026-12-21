export function kthSmallest(par: number[], vals: number[], queries: number[][]): number[] {
  const n = par.length;
  const children: number[][] = Array.from({ length: n }, () => []);
  for (let v = 1; v < n; v++) children[par[v]].push(v);

  // path XOR from the root, preorder (each subtree is a contiguous block) and subtree sizes
  const xr = new Array<number>(n).fill(0);
  xr[0] = vals[0];
  const order: number[] = [];
  const stack: number[] = [0];
  while (stack.length) {
    const u = stack.pop()!;
    order.push(u);
    for (const c of children[u]) {
      xr[c] = xr[u] ^ vals[c];
      stack.push(c);
    }
  }
  const tin = new Array<number>(n).fill(0);
  order.forEach((u, i) => (tin[u] = i));
  const size = new Array<number>(n).fill(1);
  for (let i = n - 1; i > 0; i--) size[par[order[i]]] += size[order[i]];
  const heavy = new Array<number>(n).fill(-1);
  for (let u = 0; u < n; u++) {
    let best = 0;
    for (const c of children[u]) if (size[c] > best) { best = size[c]; heavy[u] = c; }
  }

  // compress the XOR values; a Fenwick tree marks which values are present
  const values = [...new Set(xr)].sort((a, b) => a - b);
  const idx = new Map<number, number>(values.map((v, i) => [v, i + 1]));
  const m = values.length;
  const comp = xr.map((x) => idx.get(x)!);
  const bit = new Array<number>(m + 1).fill(0);
  const cnt = new Array<number>(m + 1).fill(0);
  let top = 1;
  while (top * 2 <= m) top *= 2;
  const bitAdd = (i: number, d: number): void => { for (; i <= m; i += i & -i) bit[i] += d; };
  const add = (node: number): void => { const c = comp[node]; if (++cnt[c] === 1) bitAdd(c, 1); };
  const remove = (node: number): void => { const c = comp[node]; if (--cnt[c] === 0) bitAdd(c, -1); };
  const kth = (k: number): number => {
    let pos = 0;
    for (let step = top; step > 0; step >>= 1) {
      const nxt = pos + step;
      if (nxt <= m && bit[nxt] < k) { pos = nxt; k -= bit[nxt]; }
    }
    return pos < m ? values[pos] : -1;
  };

  const at: [number, number][][] = Array.from({ length: n }, () => []);
  queries.forEach(([u, k], qi) => at[u].push([qi, k]));
  const ans = new Array<number>(queries.length).fill(-1);

  // small-to-large (sack): light children are solved and cleared first,
  // the heavy child keeps its values, then the light subtrees are added back
  const work: [number, boolean, boolean][] = [[0, true, false]];
  while (work.length) {
    const [u, keep, done] = work.pop()!;
    if (!done) {
      work.push([u, keep, true]);
      if (heavy[u] !== -1) work.push([heavy[u], true, false]);
      for (const c of children[u]) if (c !== heavy[u]) work.push([c, false, false]);
      continue;
    }
    for (const c of children[u]) {
      if (c === heavy[u]) continue;
      for (let i = tin[c]; i < tin[c] + size[c]; i++) add(order[i]);
    }
    add(u);
    for (const [qi, k] of at[u]) ans[qi] = kth(k);
    if (!keep) for (let i = tin[u]; i < tin[u] + size[u]; i++) remove(order[i]);
  }
  return ans;
}
