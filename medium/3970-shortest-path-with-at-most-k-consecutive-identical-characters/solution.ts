export function shortestPath(n: number, edges: number[][], labels: string, k: number): number {
  if (n === 1) return 0;
  const adj: [number, number][][] = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) adj[u].push([v, w]);
  // state id = node * (k + 1) + run, run = length of the equal-label block ending at node
  const width = k + 1;
  const dist = new Float64Array(n * width).fill(Infinity);
  dist[1] = 0;
  const heap = new MinHeap();
  heap.push(0, 1);
  while (heap.size() > 0) {
    const [d, id] = heap.pop();
    if (d > dist[id]) continue;
    const u = Math.floor(id / width), run = id % width;
    if (u === n - 1) return d; // first time the target is popped is optimal
    for (const [v, w] of adj[u]) {
      const nrun = labels[v] === labels[u] ? run + 1 : 1;
      if (nrun > k) continue;
      const nd = d + w, nid = v * width + nrun;
      if (nd < dist[nid]) {
        dist[nid] = nd;
        heap.push(nd, nid);
      }
    }
  }
  return -1;
}

class MinHeap {
  private keys: number[] = [];
  private vals: number[] = [];
  size(): number {
    return this.keys.length;
  }
  push(key: number, val: number): void {
    const ks = this.keys, vs = this.vals;
    let i = ks.length;
    ks.push(key);
    vs.push(val);
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (ks[p] <= key) break;
      ks[i] = ks[p];
      vs[i] = vs[p];
      i = p;
    }
    ks[i] = key;
    vs[i] = val;
  }
  pop(): [number, number] {
    const ks = this.keys, vs = this.vals;
    const top: [number, number] = [ks[0], vs[0]];
    const lastK = ks.pop()!, lastV = vs.pop()!;
    const n = ks.length;
    if (n > 0) {
      let i = 0;
      while (true) {
        let c = 2 * i + 1;
        if (c >= n) break;
        if (c + 1 < n && ks[c + 1] < ks[c]) c++;
        if (ks[c] >= lastK) break;
        ks[i] = ks[c];
        vs[i] = vs[c];
        i = c;
      }
      ks[i] = lastK;
      vs[i] = lastV;
    }
    return top;
  }
}
