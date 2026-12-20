export function countLargestGroup(n: number): number {
  // Digit sums of 1..10^4 are at most 36.
  const size: number[] = new Array(37).fill(0);
  for (let x = 1; x <= n; x++) {
    let s = 0;
    for (let y = x; y > 0; y = Math.floor(y / 10)) s += y % 10;
    size[s]++;
  }
  const largest = Math.max(...size);
  return size.filter((v) => v === largest).length;
}
