export class Spreadsheet {
  private cells = new Map<string, number>(); // only cells that were set; others read as 0

  constructor(rows: number) {}

  setCell(cell: string, value: number): void {
    this.cells.set(cell, value);
  }

  resetCell(cell: string): void {
    this.cells.delete(cell);
  }

  private operand(token: string): number {
    if (token[0] >= "A" && token[0] <= "Z") return this.cells.get(token) ?? 0;
    return parseInt(token, 10);
  }

  getValue(formula: string): number {
    const [left, right] = formula.slice(1).split("+");
    return this.operand(left) + this.operand(right);
  }
}
