class NeighborSum {
  /**
   * @param {number[][]} grid
   */
  constructor(grid) {
    this.grid = grid;
    this.n = grid.length;
    this.pos = new Map(); // value -> [row, col]
    for (let i = 0; i < this.n; i++) for (let j = 0; j < this.n; j++) this.pos.set(grid[i][j], [i, j]);
  }

  sumAround(value, deltas) {
    const [i, j] = this.pos.get(value);
    let total = 0;
    for (const [di, dj] of deltas) {
      const r = i + di, c = j + dj;
      if (r >= 0 && r < this.n && c >= 0 && c < this.n) total += this.grid[r][c];
    }
    return total;
  }

  /** @param {number} value @return {number} */
  adjacentSum(value) {
    return this.sumAround(value, [[-1, 0], [1, 0], [0, -1], [0, 1]]);
  }

  /** @param {number} value @return {number} */
  diagonalSum(value) {
    return this.sumAround(value, [[-1, -1], [-1, 1], [1, -1], [1, 1]]);
  }
}

module.exports = { NeighborSum };
