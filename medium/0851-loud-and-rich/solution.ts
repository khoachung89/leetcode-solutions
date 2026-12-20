export function loudAndRich(richer: number[][], quiet: number[]): number[] {
  const n = quiet.length;
  const poorer: number[][] = Array.from({ length: n }, () => []); // edge a -> b: a has more money than b
  const indegree: number[] = new Array(n).fill(0);
  for (const [a, b] of richer) {
    poorer[a].push(b);
    indegree[b]++;
  }
  const answer: number[] = Array.from({ length: n }, (_, i) => i); // quietest person known to be at least as rich
  const queue: number[] = [];
  for (let v = 0; v < n; v++) if (indegree[v] === 0) queue.push(v);
  // Kahn's order: a person is processed only after everyone richer than them
  for (let head = 0; head < queue.length; head++) {
    const a = queue[head];
    for (const b of poorer[a]) {
      if (quiet[answer[a]] < quiet[answer[b]]) answer[b] = answer[a];
      if (--indegree[b] === 0) queue.push(b);
    }
  }
  return answer;
}
