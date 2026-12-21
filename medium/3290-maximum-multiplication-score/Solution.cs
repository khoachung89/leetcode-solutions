public class Solution
{
    public long MaxScore(int[] a, int[] b)
    {
        // dp[j] = best score using a[0..j-1] on indexes chosen so far
        const long NEG = long.MinValue / 4;
        var dp = new long[] { 0, NEG, NEG, NEG, NEG };
        foreach (int x in b)
        {
            for (int j = 4; j >= 1; j--) // backwards so x is used once
            {
                if (dp[j - 1] == NEG) continue;
                dp[j] = Math.Max(dp[j], dp[j - 1] + (long)a[j - 1] * x);
            }
        }
        return dp[4];
    }
}
