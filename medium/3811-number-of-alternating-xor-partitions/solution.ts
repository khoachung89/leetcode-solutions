export function alternatingXOR(nums: number[], target1: number, target2: number): number {
  const MOD = 1000000007;
  const ways1 = new Map<number, number>();
  const ways2 = new Map<number, number>([[0, 1]]);
  let prefix = 0, end1 = 0, end2 = 0;
  for (const x of nums) {
    prefix ^= x;
    end1 = ways2.get(prefix ^ target1) ?? 0;
    end2 = ways1.get(prefix ^ target2) ?? 0;
    ways1.set(prefix, ((ways1.get(prefix) ?? 0) + end1) % MOD);
    ways2.set(prefix, ((ways2.get(prefix) ?? 0) + end2) % MOD);
  }
  return (end1 + end2) % MOD;
}
