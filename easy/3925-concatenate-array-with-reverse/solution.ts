export function concatWithReverse(nums: number[]): number[] {
  return [...nums, ...[...nums].reverse()];
}
