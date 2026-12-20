public class Solution
{
    public int CheckRecord(int n)
    {
        const long MOD = 1_000_000_007;
        // dp[a, l]: records so far with a absences in total and l trailing lates.
        var dp = new long[2, 3];
        dp[0, 0] = 1;
        for (int i = 0; i < n; i++)
        {
            var nxt = new long[2, 3];
            for (int a = 0; a < 2; a++)
            {
                for (int l = 0; l < 3; l++)
                {
                    long cur = dp[a, l];
                    if (cur == 0) continue;
                    nxt[a, 0] = (nxt[a, 0] + cur) % MOD; // append 'P'
                    if (l < 2) nxt[a, l + 1] = (nxt[a, l + 1] + cur) % MOD; // append 'L'
                    if (a == 0) nxt[1, 0] = (nxt[1, 0] + cur) % MOD; // append 'A'
                }
            }
            dp = nxt;
        }
        long total = 0;
        foreach (long v in dp) total = (total + v) % MOD;
        return (int)total;
    }
}
