const SIZE = 1001; // coordinates are in 0..1000

export class DetectSquares {
  private cnt = new Int32Array(SIZE * SIZE); // cnt[x * SIZE + y] = copies of point (x, y)
  private cols: number[][] = Array.from({ length: SIZE }, () => []); // distinct y values in column x

  add(point: number[]): void {
    const [x, y] = point;
    if (this.cnt[x * SIZE + y] === 0) this.cols[x].push(y);
    this.cnt[x * SIZE + y]++;
  }

  count(point: number[]): number {
    const [x, y] = point;
    const cnt = this.cnt;
    let total = 0;
    for (const py of this.cols[x]) {
      const d = py - y;
      if (d === 0) continue;
      const sameCol = cnt[x * SIZE + py];
      for (const nx of [x + d, x - d]) {
        if (nx >= 0 && nx < SIZE) total += sameCol * cnt[nx * SIZE + y] * cnt[nx * SIZE + py];
      }
    }
    return total;
  }
}
