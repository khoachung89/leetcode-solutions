export function maxScoreIndices(nums: number[]): number[] {
  // Score at division 0: every 1 is on the right.
  let score = 0;
  for (const x of nums) score += x;
  let best = score;
  let result: number[] = [0];
  for (let i = 0; i < nums.length; i++) {
    // Moving nums[i] from the right part to the left part.
    score += nums[i] === 0 ? 1 : -1;
    if (score > best) {
      best = score;
      result = [i + 1];
    } else if (score === best) {
      result.push(i + 1);
    }
  }
  return result;
}
