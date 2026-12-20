export function minimumMoves(grid: number[][]): number {
  const n = grid.length;
  // A state is the tail cell (r, c) and the orientation:
  // 0 = horizontal (head at (r, c + 1)), 1 = vertical (head at (r + 1, c)).
  const id = (r: number, c: number, o: number): number => (r * n + c) * 2 + o;
  const seen = new Uint8Array(n * n * 2);
  let queue: [number, number, number][] = [[0, 0, 0]];
  seen[id(0, 0, 0)] = 1;
  for (let moves = 0; queue.length > 0; moves++) {
    const next: [number, number, number][] = [];
    for (const [r, c, o] of queue) {
      if (r === n - 1 && c === n - 2 && o === 0) return moves;
      const cand: [number, number, number][] = [];
      if (o === 0) {
        if (c + 2 < n && grid[r][c + 2] === 0) cand.push([r, c + 1, 0]); // slide right
        if (r + 1 < n && grid[r + 1][c] === 0 && grid[r + 1][c + 1] === 0) {
          cand.push([r + 1, c, 0]); // slide down
          cand.push([r, c, 1]); // rotate clockwise
        }
      } else {
        if (r + 2 < n && grid[r + 2][c] === 0) cand.push([r + 1, c, 1]); // slide down
        if (c + 1 < n && grid[r][c + 1] === 0 && grid[r + 1][c + 1] === 0) {
          cand.push([r, c + 1, 1]); // slide right
          cand.push([r, c, 0]); // rotate counterclockwise
        }
      }
      for (const s of cand) {
        const k = id(s[0], s[1], s[2]);
        if (!seen[k]) {
          seen[k] = 1;
          next.push(s);
        }
      }
    }
    queue = next;
  }
  return -1;
}
