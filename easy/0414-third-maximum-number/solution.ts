export function thirdMax(nums: number[]): number {
  let first: number | null = null;
  let second: number | null = null;
  let third: number | null = null; // three largest distinct values
  for (const x of nums) {
    if (x === first || x === second || x === third) continue;
    if (first === null || x > first) {
      [first, second, third] = [x, first, second];
    } else if (second === null || x > second) {
      [second, third] = [x, second];
    } else if (third === null || x > third) {
      third = x;
    }
  }
  return third === null ? first! : third;
}
