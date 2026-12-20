class SubrectangleQueries {
  /**
   * @param {number[][]} rectangle
   */
  constructor(rectangle) {
    this.rect = rectangle;
    this.updates = []; // [row1, col1, row2, col2, value] in the order they happened
  }

  updateSubrectangle(row1, col1, row2, col2, newValue) {
    this.updates.push([row1, col1, row2, col2, newValue]);
  }

  getValue(row, col) {
    // the newest update that covers the cell wins
    for (let i = this.updates.length - 1; i >= 0; i--) {
      const [r1, c1, r2, c2, v] = this.updates[i];
      if (r1 <= row && row <= r2 && c1 <= col && col <= c2) return v;
    }
    return this.rect[row][col];
  }
}

module.exports = { SubrectangleQueries };
