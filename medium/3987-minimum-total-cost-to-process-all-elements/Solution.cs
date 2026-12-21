public class Solution
{
    public int MinimumCost(int[] nums, int k)
    {
        const long MOD = 1_000_000_007;
        // The run needs exactly ceil(total / k) - 1 operations, costing 1 + 2 + ... + t.
        long total = 0;
        foreach (int v in nums) total += v;
        long t = (total + k - 1) / k - 1;
        // t can reach 1e14, so halve the even factor first and reduce before multiplying.
        long a = t, b = t + 1;
        if (a % 2 == 0) a /= 2; else b /= 2;
        return (int)((a % MOD) * (b % MOD) % MOD);
    }
}
