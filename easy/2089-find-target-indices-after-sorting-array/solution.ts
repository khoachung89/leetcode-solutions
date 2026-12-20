export function targetIndices(nums: number[], target: number): number[] {
  // After sorting, the copies of target sit right after every smaller value.
  let less = 0;
  let equal = 0;
  for (const x of nums) {
    if (x < target) less++;
    else if (x === target) equal++;
  }
  const result: number[] = [];
  for (let i = less; i < less + equal; i++) result.push(i);
  return result;
}
