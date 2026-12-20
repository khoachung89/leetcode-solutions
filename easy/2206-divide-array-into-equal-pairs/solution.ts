export function divideArray(nums: number[]): boolean {
  const counts = new Array<number>(501).fill(0);
  for (const x of nums) counts[x]++;
  return counts.every((c) => c % 2 === 0);
}
