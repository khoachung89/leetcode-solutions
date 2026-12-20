export function findSubsequences(nums: number[]): number[][] {
  const result: number[][] = [];
  const path: number[] = [];
  const backtrack = (start: number): void => {
    if (path.length >= 2) result.push([...path]);
    const used = new Set<number>(); // values already placed at this position of the path
    for (let i = start; i < nums.length; i++) {
      if ((path.length > 0 && nums[i] < path[path.length - 1]) || used.has(nums[i])) continue;
      used.add(nums[i]);
      path.push(nums[i]);
      backtrack(i + 1);
      path.pop();
    }
  };
  backtrack(0);
  return result;
}
