public class Solution
{
    public int NumWays(string[] words, string target)
    {
        const long MOD = 1_000_000_007;
        int width = words[0].Length, t = target.Length;
        var count = new int[width, 26]; // how many words have letter c in column k
        foreach (var w in words)
            for (int k = 0; k < width; k++) count[k, w[k] - 'a']++;
        var dp = new long[t + 1]; // ways to build target[:j] using the columns seen so far
        dp[0] = 1;
        for (int k = 0; k < width; k++)
        {
            // go backwards so column k is used at most once per way
            for (int j = Math.Min(k + 1, t); j >= 1; j--)
            {
                int c = count[k, target[j - 1] - 'a'];
                if (c != 0) dp[j] = (dp[j] + dp[j - 1] * c) % MOD;
            }
        }
        return (int)dp[t];
    }
}
