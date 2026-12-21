public class Solution
{
    private static int Gcd(int a, int b)
    {
        while (b != 0) (a, b) = (b, a % b);
        return a;
    }

    public int SubsequencePairCount(int[] nums)
    {
        const int MOD = 1_000_000_007;
        int m = nums.Max();
        int w = m + 1;
        // dp[a, b]: ways so far with gcd(seq1) = a and gcd(seq2) = b (0 = still empty)
        var dp = new int[w, w];
        dp[0, 0] = 1;
        var g = new int[w];
        foreach (int x in nums)
        {
            for (int v = 0; v < w; v++) g[v] = Gcd(v, x); // gcd(0, x) = x
            var nxt = (int[,])dp.Clone(); // x skipped
            for (int a = 0; a < w; a++)
            {
                int ga = g[a];
                for (int b = 0; b < w; b++)
                {
                    int v = dp[a, b];
                    if (v == 0) continue;
                    nxt[ga, b] = (nxt[ga, b] + v) % MOD; // x joins seq1
                    nxt[a, g[b]] = (nxt[a, g[b]] + v) % MOD; // x joins seq2
                }
            }
            dp = nxt;
        }
        long answer = 0;
        for (int v = 1; v < w; v++) answer += dp[v, v];
        return (int)(answer % MOD);
    }
}
