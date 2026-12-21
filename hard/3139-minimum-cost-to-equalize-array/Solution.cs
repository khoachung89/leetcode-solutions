public class Solution
{
    public int MinCostToEqualizeArray(int[] nums, int cost1, int cost2)
    {
        const long MOD = 1_000_000_007;
        long n = nums.Length;
        long lo = long.MaxValue, hi = long.MinValue, total = 0;
        foreach (int x in nums)
        {
            lo = Math.Min(lo, x);
            hi = Math.Max(hi, x);
            total += x;
        }
        long baseNeed = n * hi - total;
        if (2L * cost1 <= cost2 || n <= 2) return (int)(baseNeed % MOD * cost1 % MOD);

        long best = long.MaxValue;
        for (long target = hi; target <= 2 * hi; target++)
        {
            long need = baseNeed + n * (target - hi);
            long gap = target - lo;
            long rest = need - gap;
            long cost = gap <= rest
                ? (need / 2) * cost2 + (need % 2) * cost1
                : rest * cost2 + (gap - rest) * cost1;
            best = Math.Min(best, cost);
        }
        return (int)(best % MOD);
    }
}
