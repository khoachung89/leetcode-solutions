export function champagneTower(poured: number, query_row: number, query_glass: number): number {
  let row: number[] = [poured]; // total liquid that flows into each glass of the current row
  for (let r = 0; r < query_row; r++) {
    const nxt: number[] = new Array(r + 2).fill(0);
    for (let g = 0; g < row.length; g++) {
      const extra = (row[g] - 1) / 2; // overflow beyond the glass's 1 cup, split in two
      if (extra > 0) {
        nxt[g] += extra;
        nxt[g + 1] += extra;
      }
    }
    row = nxt;
  }
  return Math.min(1, row[query_glass]);
}
