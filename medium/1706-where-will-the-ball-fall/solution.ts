export function findBall(grid: number[][]): number[] {
  const cols = grid[0].length;
  const result: number[] = [];
  for (let start = 0; start < cols; start++) {
    let c = start;
    for (const row of grid) {
      const d = row[c]; // 1 sends the ball right, -1 sends it left
      const nc = c + d;
      // Stuck against a wall, or in a V formed with the neighbour board.
      if (nc < 0 || nc >= cols || row[nc] !== d) {
        c = -1;
        break;
      }
      c = nc;
    }
    result.push(c);
  }
  return result;
}
