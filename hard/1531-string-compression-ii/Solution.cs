public class Solution
{
    public int GetLengthOfOptimalCompression(string s, int k)
    {
        int n = s.Length;
        const int INF = int.MaxValue / 2;
        // dp[i, r] = shortest encoding of s[i..] when up to r deletions remain.
        var dp = new int[n + 1, k + 1];
        for (int i = 0; i < n; i++)
            for (int r = 0; r <= k; r++) dp[i, r] = INF;
        for (int i = n - 1; i >= 0; i--)
        {
            for (int r = 0; r <= k; r++)
            {
                int best = r > 0 ? dp[i + 1, r - 1] : INF; // delete s[i]
                int same = 0, deleted = 0;
                for (int j = i; j < n; j++)
                {
                    if (s[j] == s[i]) same++;
                    else if (++deleted > r) break;
                    best = Math.Min(best, RunLen(same) + dp[j + 1, r - deleted]);
                }
                dp[i, r] = best;
            }
        }
        return dp[0, k];
    }

    private static int RunLen(int c) => c == 1 ? 1 : c < 10 ? 2 : c < 100 ? 3 : 4;
}
