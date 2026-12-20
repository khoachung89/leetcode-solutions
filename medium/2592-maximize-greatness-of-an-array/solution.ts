export function maximizeGreatness(nums: number[]): number {
  const arr = [...nums].sort((a, b) => a - b);
  let matched = 0;
  for (const x of arr) {
    if (x > arr[matched]) matched++;
  }
  return matched;
}
