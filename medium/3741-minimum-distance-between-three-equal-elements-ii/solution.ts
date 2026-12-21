export function minimumDistance(nums: number[]): number {
  // distance of sorted indices i < j < k is 2 * (k - i);
  // keep only the last two indices of each value
  const older = new Map<number, number>();
  const newer = new Map<number, number>();
  let best = -1;
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i];
    if (!newer.has(x)) {
      newer.set(x, i);
      continue;
    }
    if (older.has(x)) {
      const d = 2 * (i - older.get(x)!);
      if (best < 0 || d < best) best = d;
    }
    older.set(x, newer.get(x)!);
    newer.set(x, i);
  }
  return best;
}
