public class Solution
{
    public int CountCoprime(int[][] mat)
    {
        const long MOD = 1_000_000_007;
        int top = 1;
        foreach (var row in mat) foreach (int x in row) top = Math.Max(top, x);
        // dp[g] = ways to pick from the rows so far with gcd g (dp[0] = nothing picked)
        var dp = new long[top + 1];
        dp[0] = 1;
        foreach (var row in mat)
        {
            var cnt = new long[top + 1];
            foreach (int x in row) cnt[x]++;
            var ndp = new long[top + 1];
            for (int g = 0; g <= top; g++)
            {
                if (dp[g] == 0) continue;
                for (int x = 1; x <= top; x++)
                {
                    if (cnt[x] == 0) continue;
                    int ng = Gcd(g, x);
                    ndp[ng] = (ndp[ng] + dp[g] * cnt[x]) % MOD;
                }
            }
            dp = ndp;
        }
        return (int)dp[1];
    }

    private static int Gcd(int a, int b)
    {
        while (b != 0) (a, b) = (b, a % b);
        return a;
    }
}
