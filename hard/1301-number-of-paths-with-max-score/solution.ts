export function pathsWithMaxScore(board: string[]): number[] {
  const MOD = 1000000007;
  const n = board.length;
  // best[i][j]: max score from (i, j) to 'S'; ways[i][j]: paths with that score (0 = unreachable).
  const best: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(n + 1).fill(0));
  const ways: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(n + 1).fill(0));
  ways[n - 1][n - 1] = 1;
  for (let i = n - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      const ch = board[i][j];
      if (ch === "X" || ch === "S") continue;
      let top = -1;
      let cnt = 0;
      // (i, j) is fed by its down, right and down-right neighbours.
      const sources: Array<[number, number]> = [[i + 1, j], [i, j + 1], [i + 1, j + 1]];
      for (const [a, b] of sources) {
        if (ways[a][b] === 0) continue;
        if (best[a][b] > top) {
          top = best[a][b];
          cnt = ways[a][b];
        } else if (best[a][b] === top) {
          cnt = (cnt + ways[a][b]) % MOD;
        }
      }
      if (cnt) {
        best[i][j] = top + (ch === "E" ? 0 : ch.charCodeAt(0) - 48);
        ways[i][j] = cnt;
      }
    }
  }
  return ways[0][0] ? [best[0][0], ways[0][0]] : [0, 0];
}
