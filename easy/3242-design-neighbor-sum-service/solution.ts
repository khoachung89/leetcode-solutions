export class NeighborSum {
  private grid: number[][];
  private n: number;
  private pos = new Map<number, [number, number]>(); // value -> [row, col]

  constructor(grid: number[][]) {
    this.grid = grid;
    this.n = grid.length;
    for (let i = 0; i < this.n; i++) for (let j = 0; j < this.n; j++) this.pos.set(grid[i][j], [i, j]);
  }

  private sumAround(value: number, deltas: number[][]): number {
    const [i, j] = this.pos.get(value)!;
    let total = 0;
    for (const [di, dj] of deltas) {
      const r = i + di, c = j + dj;
      if (r >= 0 && r < this.n && c >= 0 && c < this.n) total += this.grid[r][c];
    }
    return total;
  }

  adjacentSum(value: number): number {
    return this.sumAround(value, [[-1, 0], [1, 0], [0, -1], [0, 1]]);
  }

  diagonalSum(value: number): number {
    return this.sumAround(value, [[-1, -1], [-1, 1], [1, -1], [1, 1]]);
  }
}
