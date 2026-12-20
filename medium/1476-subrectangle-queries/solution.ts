export class SubrectangleQueries {
  private rect: number[][];
  private updates: number[][] = []; // [row1, col1, row2, col2, value] in the order they happened

  constructor(rectangle: number[][]) {
    this.rect = rectangle;
  }

  updateSubrectangle(row1: number, col1: number, row2: number, col2: number, newValue: number): void {
    this.updates.push([row1, col1, row2, col2, newValue]);
  }

  getValue(row: number, col: number): number {
    // the newest update that covers the cell wins
    for (let i = this.updates.length - 1; i >= 0; i--) {
      const [r1, c1, r2, c2, v] = this.updates[i];
      if (r1 <= row && row <= r2 && c1 <= col && col <= c2) return v;
    }
    return this.rect[row][col];
  }
}
