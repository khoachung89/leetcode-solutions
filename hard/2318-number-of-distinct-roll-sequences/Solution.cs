public class Solution
{
    private const int MOD = 1_000_000_007;

    private static int Gcd(int x, int y) => y == 0 ? x : Gcd(y, x % y);

    public int DistinctSequences(int n)
    {
        if (n == 1) return 6;
        // ok[a, b]: faces a and b (0-based) may stand next to each other
        var ok = new bool[6, 6];
        for (int a = 0; a < 6; a++)
            for (int b = 0; b < 6; b++)
                ok[a, b] = a != b && Gcd(a + 1, b + 1) == 1;
        // dp[a, b] = sequences whose last two rolls are a, b
        var dp = new long[6, 6];
        for (int a = 0; a < 6; a++)
            for (int b = 0; b < 6; b++)
                dp[a, b] = ok[a, b] ? 1 : 0;
        for (int step = 0; step < n - 2; step++)
        {
            var nxt = new long[6, 6];
            for (int a = 0; a < 6; a++)
            {
                for (int b = 0; b < 6; b++)
                {
                    long cur = dp[a, b];
                    if (cur == 0) continue;
                    for (int c = 0; c < 6; c++)
                    {
                        // c must fit next to b and differ from the roll two steps back
                        if (ok[b, c] && c != a) nxt[b, c] = (nxt[b, c] + cur) % MOD;
                    }
                }
            }
            dp = nxt;
        }
        long total = 0;
        foreach (long v in dp) total = (total + v) % MOD;
        return (int)total;
    }
}
