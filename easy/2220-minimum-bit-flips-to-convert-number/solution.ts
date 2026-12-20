export function minBitFlips(start: number, goal: number): number {
  let diff = start ^ goal; // 1 exactly where the two numbers disagree
  let count = 0;
  while (diff !== 0) {
    diff &= diff - 1; // clear the lowest set bit
    count++;
  }
  return count;
}
