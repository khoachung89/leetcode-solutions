public class Solution
{
    public int NumberOfGoodSubsets(int[] nums)
    {
        const long MOD = 1_000_000_007;
        int[] primes = { 2, 3, 5, 7, 11, 13, 17, 19, 23, 29 };
        var cnt = new long[31];
        foreach (int x in nums) cnt[x]++;

        // dp[mask] = ways to pick distinct values (> 1) whose product uses exactly the primes in mask
        var dp = new long[1 << 10];
        dp[0] = 1;
        for (int x = 2; x <= 30; x++)
        {
            if (cnt[x] == 0) continue;
            int mask = 0, v = x;
            bool ok = true;
            for (int i = 0; i < primes.Length; i++)
            {
                int p = primes[i];
                if (v % p == 0)
                {
                    v /= p;
                    if (v % p == 0) { ok = false; break; } // x has a squared prime factor
                    mask |= 1 << i;
                }
            }
            if (!ok) continue;
            // go downwards so each value is used at most once
            for (int s = (1 << 10) - 1; s >= 0; s--)
                if ((s & mask) == 0 && dp[s] != 0)
                    dp[s | mask] = (dp[s | mask] + dp[s] * cnt[x]) % MOD;
        }

        long total = 0;
        for (int s = 1; s < 1 << 10; s++) total = (total + dp[s]) % MOD;
        // every subset of the 1s can be added to a good subset
        for (long i = 0; i < cnt[1]; i++) total = total * 2 % MOD;
        return (int)total;
    }
}
