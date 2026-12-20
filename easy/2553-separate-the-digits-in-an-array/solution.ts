export function separateDigits(nums: number[]): number[] {
  const result: number[] = [];
  for (const x of nums) {
    for (const ch of String(x)) result.push(ch.charCodeAt(0) - 48);
  }
  return result;
}
