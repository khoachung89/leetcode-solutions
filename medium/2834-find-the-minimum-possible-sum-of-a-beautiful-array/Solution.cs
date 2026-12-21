public class Solution
{
    public int MinimumPossibleSum(int n, int target)
    {
        const long MOD = 1_000_000_007;
        // 1..m are safe together: two of them never reach target (m = target / 2).
        long m = Math.Min(n, target / 2);
        long rest = n - m;
        // The remaining values are target, target + 1, ..., target + rest - 1.
        // Every product stays below 9.2e18, so long arithmetic is exact.
        long total = m * (m + 1) / 2 + rest * target + rest * (rest - 1) / 2;
        return (int)(total % MOD);
    }
}
