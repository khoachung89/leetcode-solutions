export function minElements(nums: number[], limit: number, goal: number): number {
  let sum = 0;
  for (const x of nums) sum += x; // at most 1e11 in size, exact in a double
  const diff = Math.abs(goal - sum);
  // Each new element can cover at most `limit` of the gap.
  return Math.ceil(diff / limit);
}
