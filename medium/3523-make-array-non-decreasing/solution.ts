export function maximumPossibleSize(nums: number[]): number {
  // keep every element that is at least the maximum before it;
  // each smaller element is merged into the block of the last kept one
  let count = 0;
  let best = 0;
  for (const x of nums) {
    if (x >= best) {
      count++;
      best = x;
    }
  }
  return count;
}
