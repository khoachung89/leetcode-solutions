public class Solution
{
    public int NumberOfPermutations(int n, int[][] requirements)
    {
        const long MOD = 1_000_000_007;
        var req = new int[n];
        Array.Fill(req, -1);
        int m = 0;
        foreach (var r in requirements)
        {
            req[r[0]] = r[1];
            m = Math.Max(m, r[1]);
        }
        if (req[0] > 0) return 0;
        // dp[j] = ways for the prefix seen so far to hold exactly j inversions
        var dp = new long[m + 1];
        dp[0] = 1;
        var pre = new long[m + 2];
        for (int i = 1; i < n; i++)
        {
            // the new element is smaller than k of the i before it, k in 0..i
            for (int j = 0; j <= m; j++) pre[j + 1] = (pre[j] + dp[j]) % MOD;
            var next = new long[m + 1];
            for (int j = 0; j <= m; j++)
                next[j] = (pre[j + 1] - pre[Math.Max(0, j - i)] + MOD) % MOD;
            dp = next;
            if (req[i] >= 0)
            {
                long keep = dp[req[i]];
                Array.Clear(dp);
                dp[req[i]] = keep;
            }
        }
        return (int)dp[req[n - 1]];
    }
}
