public class Solution
{
    private const long MOD = 1_000_000_007;

    public int CountOfPairs(int[] nums)
    {
        int n = nums.Length;
        // Forced rises of arr1 use up part of the room; m is the free room left.
        long m = nums[n - 1];
        for (int i = 1; i < n; i++) m -= Math.Max(0, nums[i] - nums[i - 1]);
        if (m < 0) return 0;
        // Non-decreasing sequences of length n with values in [0, m]: C(m + n, n).
        long num = 1, den = 1;
        for (int k = 1; k <= n; k++)
        {
            num = num * (m + k) % MOD;
            den = den * k % MOD;
        }
        return (int)(num * PowMod(den, MOD - 2) % MOD);
    }

    private static long PowMod(long b, long e)
    {
        long result = 1;
        b %= MOD;
        while (e > 0)
        {
            if ((e & 1) == 1) result = result * b % MOD;
            b = b * b % MOD;
            e >>= 1;
        }
        return result;
    }
}
