export function findAnswer(n: number, edges: number[][]): boolean[] {
  const adj: [number, number][][] = Array.from({ length: n }, () => []);
  for (const [a, b, w] of edges) {
    adj[a].push([b, w]);
    adj[b].push([a, w]);
  }

  // Dijkstra with a binary min-heap of [distance, node]
  const dijkstra = (src: number): number[] => {
    const dist = new Array<number>(n).fill(Infinity);
    dist[src] = 0;
    const heap: [number, number][] = [[0, src]];
    const push = (item: [number, number]) => {
      heap.push(item);
      let i = heap.length - 1;
      while (i > 0) {
        const p = (i - 1) >> 1;
        if (heap[p][0] <= heap[i][0]) break;
        [heap[p], heap[i]] = [heap[i], heap[p]];
        i = p;
      }
    };
    const pop = (): [number, number] => {
      const top = heap[0];
      const last = heap.pop()!;
      if (heap.length > 0) {
        heap[0] = last;
        let i = 0;
        for (;;) {
          const l = 2 * i + 1, r = l + 1;
          let s = i;
          if (l < heap.length && heap[l][0] < heap[s][0]) s = l;
          if (r < heap.length && heap[r][0] < heap[s][0]) s = r;
          if (s === i) break;
          [heap[s], heap[i]] = [heap[i], heap[s]];
          i = s;
        }
      }
      return top;
    };
    while (heap.length > 0) {
      const [d, u] = pop();
      if (d > dist[u]) continue;
      for (const [v, w] of adj[u]) {
        if (d + w < dist[v]) {
          dist[v] = d + w;
          push([dist[v], v]);
        }
      }
    }
    return dist;
  };

  const fromStart = dijkstra(0);
  const fromEnd = dijkstra(n - 1);
  const total = fromStart[n - 1];
  if (total === Infinity) return edges.map(() => false);
  return edges.map(
    ([a, b, w]) => fromStart[a] + w + fromEnd[b] === total || fromStart[b] + w + fromEnd[a] === total
  );
}
