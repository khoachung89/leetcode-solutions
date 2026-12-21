public class Solution
{
    public int CountSubMultisets(IList<int> nums, int l, int r)
    {
        const long MOD = 1_000_000_007;
        var cnt = new Dictionary<int, int>();
        long zeros = 0;
        foreach (int x in nums)
        {
            if (x == 0) zeros++;
            else cnt[x] = cnt.GetValueOrDefault(x) + 1;
        }
        var dp = new long[r + 1]; // dp[s] = number of sub-multisets with sum s
        dp[0] = 1;
        foreach (var (v, c) in cnt)
        {
            if (v > r) continue;
            var next = new long[r + 1];
            long window = (long)(c + 1) * v;
            for (int s = 0; s <= r; s++)
            {
                // next[s] = dp[s] + dp[s - v] + ... + dp[s - c*v]
                long val = dp[s];
                if (s >= v) val += next[s - v];
                if (s >= window) val -= dp[s - window];
                next[s] = ((val % MOD) + MOD) % MOD;
            }
            dp = next;
        }
        long total = 0;
        for (int s = l; s <= r; s++) total = (total + dp[s]) % MOD;
        return (int)((zeros + 1) % MOD * total % MOD);
    }
}
