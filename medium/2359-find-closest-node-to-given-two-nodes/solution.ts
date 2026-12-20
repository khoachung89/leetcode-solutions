export function closestMeetingNode(edges: number[], node1: number, node2: number): number {
  const n = edges.length;
  // Walk the single path out of start; stop at a dead end or a repeat.
  const distances = (start: number): number[] => {
    const dist: number[] = new Array(n).fill(-1);
    let d = 0;
    let u = start;
    while (u !== -1 && dist[u] === -1) {
      dist[u] = d++;
      u = edges[u];
    }
    return dist;
  };
  const d1 = distances(node1);
  const d2 = distances(node2);
  let best = n + 1;
  let answer = -1;
  for (let i = 0; i < n; i++) {
    if (d1[i] !== -1 && d2[i] !== -1) {
      const worst = Math.max(d1[i], d2[i]);
      if (worst < best) {
        best = worst;
        answer = i;
      }
    }
  }
  return answer;
}
