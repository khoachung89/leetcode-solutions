const SIZE = 1e6;

export function isEscapePossible(blocked: number[][], source: number[], target: number[]): boolean {
  const walls = new Set(blocked.map(([r, c]) => r * SIZE + c));
  // b blocked cells can wall off at most b * (b - 1) / 2 cells (a diagonal across a corner).
  const limit = (blocked.length * (blocked.length - 1)) / 2;
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

  // True if `start` reaches `goal` or more than `limit` cells, so no wall can hold it.
  const escapes = (start: number[], goal: number[]): boolean => {
    const goalKey = goal[0] * SIZE + goal[1];
    const seen = new Set<number>([start[0] * SIZE + start[1]]);
    const queue: number[][] = [start];
    for (let head = 0; head < queue.length; head++) {
      const [r, c] = queue[head];
      for (const [dr, dc] of dirs) {
        const nr = r + dr, nc = c + dc;
        if (nr < 0 || nr >= SIZE || nc < 0 || nc >= SIZE) continue;
        const key = nr * SIZE + nc;
        if (walls.has(key) || seen.has(key)) continue;
        if (key === goalKey) return true;
        seen.add(key);
        if (seen.size > limit) return true;
        queue.push([nr, nc]);
      }
    }
    return false;
  };

  // Both ends must be free: either could be the one that is trapped.
  return escapes(source, target) && escapes(target, source);
}
