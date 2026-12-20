export function numRookCaptures(board: string[][]): number {
  const n = board.length;
  let rr = 0;
  let rc = 0;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (board[r][c] === "R") {
        rr = r;
        rc = c;
      }
    }
  }
  let captures = 0;
  const dirs: Array<[number, number]> = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  for (const [dr, dc] of dirs) {
    let r = rr + dr;
    let c = rc + dc;
    // Slide until the edge or the first piece; only a pawn there counts.
    while (r >= 0 && r < n && c >= 0 && c < n) {
      if (board[r][c] !== ".") {
        if (board[r][c] === "p") captures++;
        break;
      }
      r += dr;
      c += dc;
    }
  }
  return captures;
}
