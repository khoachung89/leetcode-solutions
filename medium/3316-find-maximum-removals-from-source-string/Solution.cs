public class Solution
{
    public int MaxRemovals(string source, string pattern, int[] targetIndices)
    {
        const int Neg = int.MinValue / 2;
        int m = pattern.Length;
        var removable = new int[source.Length];
        foreach (int i in targetIndices) removable[i] = 1;
        // dp[j]: most removals so far while pattern[0..j) is matched by the kept characters
        var dp = new int[m + 1];
        Array.Fill(dp, Neg);
        dp[0] = 0;
        for (int i = 0; i < source.Length; i++)
        {
            int t = removable[i];
            for (int j = m; j >= 1; j--) // right to left so dp[j - 1] is still the old value
            {
                int skip = dp[j] + t; // do not use source[i] for the pattern (remove it if allowed)
                dp[j] = pattern[j - 1] == source[i] ? Math.Max(skip, dp[j - 1]) : skip;
            }
            dp[0] += t;
        }
        return dp[m];
    }
}
