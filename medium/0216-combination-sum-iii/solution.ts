export function combinationSum3(k: number, n: number): number[][] {
  const result: number[][] = [];
  const path: number[] = [];
  const backtrack = (start: number, remaining: number): void => {
    if (path.length === k) {
      if (remaining === 0) result.push([...path]);
      return;
    }
    for (let d = start; d <= 9; d++) {
      if (d > remaining) break; // digits only grow from here, so the sum is already too big
      path.push(d);
      backtrack(d + 1, remaining - d);
      path.pop();
    }
  };
  backtrack(1, n);
  return result;
}
