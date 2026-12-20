public class Solution
{
    public int NumMusicPlaylists(int n, int goal, int k)
    {
        const long MOD = 1_000_000_007;
        // dp[j] = playlists of the current length that use exactly j distinct songs
        var dp = new long[n + 1];
        dp[0] = 1;
        for (int len = 0; len < goal; len++)
        {
            var nxt = new long[n + 1];
            for (int j = 1; j <= n; j++)
            {
                long newSong = dp[j - 1] * (n - j + 1) % MOD;
                long replay = j > k ? dp[j] * (j - k) % MOD : 0;
                nxt[j] = (newSong + replay) % MOD;
            }
            dp = nxt;
        }
        return (int)dp[n];
    }
}
