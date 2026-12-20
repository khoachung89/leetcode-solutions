export function subsetsWithDup(nums: number[]): number[][] {
  nums.sort((a, b) => a - b); // equal values become neighbours
  const result: number[][] = [];
  const path: number[] = [];
  const backtrack = (start: number): void => {
    result.push([...path]); // every partial choice is a subset
    for (let i = start; i < nums.length; i++) {
      if (i > start && nums[i] === nums[i - 1]) continue; // same value already tried here
      path.push(nums[i]);
      backtrack(i + 1);
      path.pop();
    }
  };
  backtrack(0);
  return result;
}
