export function permuteUnique(nums: number[]): number[][] {
  const sorted = [...nums].sort((a, b) => a - b); // equal values become neighbours
  const result: number[][] = [];
  const path: number[] = [];
  const used: boolean[] = new Array(sorted.length).fill(false);

  const backtrack = (): void => {
    if (path.length === sorted.length) {
      result.push([...path]);
      return;
    }
    for (let i = 0; i < sorted.length; i++) {
      if (used[i]) continue;
      // Among equal values, always place them in index order; anything else repeats a permutation.
      if (i > 0 && sorted[i] === sorted[i - 1] && !used[i - 1]) continue;
      used[i] = true;
      path.push(sorted[i]);
      backtrack();
      path.pop();
      used[i] = false;
    }
  };

  backtrack();
  return result;
}
