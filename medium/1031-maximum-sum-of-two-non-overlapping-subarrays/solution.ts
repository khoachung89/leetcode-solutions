export function maxSumTwoNoOverlap(nums: number[], firstLen: number, secondLen: number): number {
  const prefix: number[] = [0];
  for (const x of nums) prefix.push(prefix[prefix.length - 1] + x);

  // Best total with a window of size `left` placed before a window of size `right`.
  const best = (left: number, right: number): number => {
    let result = 0;
    let bestLeft = 0; // best left-window sum ending at or before the current split
    for (let end = left + right; end <= nums.length; end++) {
      const split = end - right;
      bestLeft = Math.max(bestLeft, prefix[split] - prefix[split - left]);
      result = Math.max(result, bestLeft + prefix[end] - prefix[split]);
    }
    return result;
  };

  return Math.max(best(firstLen, secondLen), best(secondLen, firstLen));
}
