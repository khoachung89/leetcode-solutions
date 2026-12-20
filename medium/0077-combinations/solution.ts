export function combine(n: number, k: number): number[][] {
  const result: number[][] = [];
  const path: number[] = [];
  const backtrack = (start: number): void => {
    if (path.length === k) {
      result.push(path.slice());
      return;
    }
    // leave enough numbers after i to fill the remaining slots
    const last = n - (k - path.length) + 1;
    for (let i = start; i <= last; i++) {
      path.push(i);
      backtrack(i + 1);
      path.pop();
    }
  };
  backtrack(1);
  return result;
}
