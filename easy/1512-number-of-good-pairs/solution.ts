export function numIdenticalPairs(nums: number[]): number {
  const seen = new Map<number, number>(); // value -> count so far
  let pairs = 0;
  for (const x of nums) {
    const c = seen.get(x) ?? 0;
    pairs += c; // x pairs with every earlier equal value
    seen.set(x, c + 1);
  }
  return pairs;
}
