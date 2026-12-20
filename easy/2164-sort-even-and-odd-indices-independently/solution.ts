export function sortEvenOdd(nums: number[]): number[] {
  const even: number[] = [], odd: number[] = [];
  nums.forEach((x, i) => (i % 2 === 0 ? even : odd).push(x));
  even.sort((a, b) => a - b); // even indices: ascending
  odd.sort((a, b) => b - a); // odd indices: descending
  return nums.map((_, i) => (i % 2 === 0 ? even[i >> 1] : odd[i >> 1]));
}
