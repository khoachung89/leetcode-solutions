export function calculateMinimumHP(dungeon: number[][]): number {
  // need[j] = least health needed when stepping onto cell (i, j) of the
  // current row, filled from the bottom-right corner backwards.
  const m = dungeon.length;
  const n = dungeon[0].length;
  const need: number[] = new Array(n + 1).fill(Infinity);
  need[n - 1] = 1; // virtual cell right of / below the princess: arrive with 1 HP
  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      const bestNext = Math.min(need[j], need[j + 1]); // below or right
      need[j] = Math.max(1, bestNext - dungeon[i][j]);
    }
    need[n] = Infinity; // keep the sentinel only for the last row
  }
  return need[0];
}
