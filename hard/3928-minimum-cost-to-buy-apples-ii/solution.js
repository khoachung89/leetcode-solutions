/**
 * @param {number} n
 * @param {number[]} prices
 * @param {number[][]} roads
 * @return {number[]}
 */
var minCost = function (n, prices, roads) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v, c, t] of roads) {
    adj[u].push([v, c, c * t]);
    adj[v].push([u, c, c * t]);
  }
  const ans = new Array(n);
  const dist = new Array(2 * n);
  for (let s = 0; s < n; s++) {
    // layered Dijkstra: state 2v = at v empty, 2v+1 = at v carrying apples
    let limit = prices[s];
    dist.fill(Infinity);
    dist[2 * s] = 0;
    const heap = new MinHeap();
    heap.push(0, 2 * s);
    const relax = (nd, ns) => {
      if (nd < limit && nd < dist[ns]) {
        dist[ns] = nd;
        heap.push(nd, ns);
      }
    };
    while (heap.size() > 0) {
      const [d, state] = heap.pop();
      if (d > dist[state] || d >= limit) continue;
      if (state === 2 * s + 1) {
        limit = d;
        break;
      }
      const v = state >> 1, loaded = state & 1;
      if (!loaded) relax(d + prices[v], 2 * v + 1);
      for (const [w, c, ct] of adj[v]) relax(d + (loaded ? ct : c), 2 * w + loaded);
    }
    ans[s] = limit;
  }
  return ans;
};

class MinHeap {
  constructor() {
    this.keys = [];
    this.vals = [];
  }
  size() {
    return this.keys.length;
  }
  push(key, val) {
    const k = this.keys, v = this.vals;
    let i = k.length;
    k.push(key);
    v.push(val);
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (k[p] <= key) break;
      k[i] = k[p];
      v[i] = v[p];
      i = p;
    }
    k[i] = key;
    v[i] = val;
  }
  pop() {
    const k = this.keys, v = this.vals;
    const top = [k[0], v[0]];
    const lastK = k.pop(), lastV = v.pop();
    if (k.length > 0) {
      let i = 0;
      const len = k.length;
      while (true) {
        let c = 2 * i + 1;
        if (c >= len) break;
        if (c + 1 < len && k[c + 1] < k[c]) c++;
        if (k[c] >= lastK) break;
        k[i] = k[c];
        v[i] = v[c];
        i = c;
      }
      k[i] = lastK;
      v[i] = lastV;
    }
    return top;
  }
}

module.exports = { minCost };
