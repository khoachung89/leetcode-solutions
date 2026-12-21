export function countDigitOccurrences(nums: number[], digit: number): number {
  let count = 0;
  for (let x of nums) {
    while (x > 0) { // every value is at least 1
      if (x % 10 === digit) count++;
      x = Math.floor(x / 10);
    }
  }
  return count;
}
