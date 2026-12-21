class Spreadsheet {
  /**
   * @param {number} rows
   */
  constructor(rows) {
    this.cells = new Map(); // only cells that were set; others read as 0
  }

  /**
   * @param {string} cell
   * @param {number} value
   * @return {void}
   */
  setCell(cell, value) {
    this.cells.set(cell, value);
  }

  /**
   * @param {string} cell
   * @return {void}
   */
  resetCell(cell) {
    this.cells.delete(cell);
  }

  operand(token) {
    if (token[0] >= "A" && token[0] <= "Z") return this.cells.get(token) ?? 0;
    return parseInt(token, 10);
  }

  /**
   * @param {string} formula
   * @return {number}
   */
  getValue(formula) {
    const [left, right] = formula.slice(1).split("+");
    return this.operand(left) + this.operand(right);
  }
}

module.exports = { Spreadsheet };
