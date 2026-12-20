class NumMatrix {
  /**
   * @param {number[][]} matrix
   */
  constructor(matrix) {
    const rows = matrix.length;
    const cols = matrix[0].length;
    // pre[r][c] = sum of the rectangle made of the first r rows and first c columns
    this.pre = Array.from({ length: rows + 1 }, () => new Array(cols + 1).fill(0));
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        this.pre[r + 1][c + 1] = matrix[r][c] + this.pre[r][c + 1] + this.pre[r + 1][c] - this.pre[r][c];
      }
    }
  }

  /**
   * @param {number} row1
   * @param {number} col1
   * @param {number} row2
   * @param {number} col2
   * @return {number}
   */
  sumRegion(row1, col1, row2, col2) {
    const p = this.pre;
    return p[row2 + 1][col2 + 1] - p[row1][col2 + 1] - p[row2 + 1][col1] + p[row1][col1];
  }
}

module.exports = { NumMatrix };
