export function minimumOperations(nums: number[], start: number, goal: number): number {
  const seen: boolean[] = new Array(1001).fill(false);
  seen[start] = true;
  let level: number[] = [start];
  let steps = 0;
  while (level.length > 0) {
    steps++;
    const next: number[] = [];
    for (const x of level) {
      for (const num of nums) {
        for (const y of [x + num, x - num, x ^ num]) {
          if (y === goal) return steps;
          if (y >= 0 && y <= 1000 && !seen[y]) {
            seen[y] = true;
            next.push(y);
          }
        }
      }
    }
    level = next;
  }
  return -1;
}
