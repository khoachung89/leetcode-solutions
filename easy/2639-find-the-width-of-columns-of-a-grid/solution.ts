export function findColumnWidth(grid: number[][]): number[] {
  const ans: number[] = new Array(grid[0].length).fill(0);
  // Width of a number = characters in its decimal form, the minus sign included.
  for (const row of grid) {
    for (let j = 0; j < row.length; j++) ans[j] = Math.max(ans[j], String(row[j]).length);
  }
  return ans;
}
