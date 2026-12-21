export function minMoves(matrix: string[]): number {
  const m = matrix.length, n = matrix[0].length;
  const isLetter = (ch: string): boolean => ch >= "A" && ch <= "Z";
  const portals = new Map<string, number[]>(); // letter -> list of cell ids
  for (let r = 0; r < m; r++)
    for (let c = 0; c < n; c++) {
      const ch = matrix[r][c];
      if (isLetter(ch)) {
        if (!portals.has(ch)) portals.set(ch, []);
        portals.get(ch)!.push(r * n + c);
      }
    }
  const dist: number[] = new Array(m * n).fill(Infinity);
  dist[0] = 0;
  // 0-1 BFS deque: "front" holds cells at the current distance (free teleports),
  // "back" is a FIFO queue of cells reached by a paid step.
  const front: number[] = [], back: number[] = [0];
  let head = 0;
  const used = new Set<string>();
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  while (front.length || head < back.length) {
    const id = front.length ? front.pop()! : back[head++];
    const r = Math.floor(id / n), c = id % n;
    const d = dist[id];
    if (r === m - 1 && c === n - 1) return d;
    const ch = matrix[r][c];
    // Teleport for free: same distance, so these cells go to the front.
    if (isLetter(ch) && !used.has(ch)) {
      used.add(ch);
      for (const p of portals.get(ch)!) {
        if (dist[p] > d) {
          dist[p] = d;
          front.push(p);
        }
      }
    }
    for (const [dr, dc] of dirs) {
      const nr = r + dr, nc = c + dc;
      if (nr < 0 || nr >= m || nc < 0 || nc >= n || matrix[nr][nc] === "#") continue;
      const nid = nr * n + nc;
      if (dist[nid] > d + 1) {
        dist[nid] = d + 1;
        back.push(nid);
      }
    }
  }
  return -1;
}
