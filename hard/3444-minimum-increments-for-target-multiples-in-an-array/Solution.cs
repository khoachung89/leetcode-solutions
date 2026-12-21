public class Solution
{
    public int MinimumIncrements(int[] nums, int[] target)
    {
        int m = target.Length, full = (1 << m) - 1;
        const long CAP = 1_000_000_000; // an lcm above this costs more than the trivial answer
        const long INF = long.MaxValue / 4;
        var lcm = new long[full + 1];
        lcm[0] = 1;
        for (int mask = 1; mask <= full; mask++)
        {
            int low = System.Numerics.BitOperations.TrailingZeroCount(mask);
            long prev = lcm[mask & (mask - 1)];
            lcm[mask] = prev > CAP ? prev : prev / Gcd(prev, target[low]) * target[low];
        }
        var dp = new long[full + 1]; // dp[mask]: min cost so that the targets in mask are covered
        Array.Fill(dp, INF);
        dp[0] = 0;
        var cost = new long[full + 1];
        foreach (int x in nums)
        {
            for (int mask = 1; mask <= full; mask++)
            {
                long l = lcm[mask];
                cost[mask] = l > CAP ? INF : (l - x % l) % l;
            }
            var next = (long[])dp.Clone();
            for (int mask = 1; mask <= full; mask++)
            {
                for (int sub = mask; sub > 0; sub = (sub - 1) & mask)
                {
                    long v = dp[mask ^ sub] + cost[sub];
                    if (v < next[mask]) next[mask] = v;
                }
            }
            dp = next;
        }
        return (int)dp[full];
    }

    private static long Gcd(long a, long b)
    {
        while (b != 0) (a, b) = (b, a % b);
        return a;
    }
}
