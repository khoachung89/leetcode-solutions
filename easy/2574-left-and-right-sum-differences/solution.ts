export function leftRightDifference(nums: number[]): number[] {
  let right = nums.reduce((a, b) => a + b, 0);
  let left = 0;
  const answer: number[] = [];
  for (const x of nums) {
    right -= x;
    answer.push(Math.abs(left - right));
    left += x;
  }
  return answer;
}
