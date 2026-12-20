public class Solution
{
    public int StrangePrinter(string s)
    {
        // Runs of equal letters always print together, so collapse them first.
        var sb = new System.Text.StringBuilder();
        foreach (char ch in s)
            if (sb.Length == 0 || sb[sb.Length - 1] != ch) sb.Append(ch);
        string t = sb.ToString();
        int n = t.Length;
        // dp[i, j] = fewest turns to print t[i..j].
        var dp = new int[n, n];
        for (int i = n - 1; i >= 0; i--)
        {
            dp[i, i] = 1;
            for (int j = i + 1; j < n; j++)
            {
                // Default: print t[j] on its own turn.
                int best = dp[i, j - 1] + 1;
                // Or let t[j] ride on the turn that prints an earlier equal letter t[k].
                for (int k = i; k < j; k++)
                {
                    if (t[k] == t[j])
                    {
                        int inner = k + 1 <= j - 1 ? dp[k + 1, j - 1] : 0;
                        best = Math.Min(best, dp[i, k] + inner);
                    }
                }
                dp[i, j] = best;
            }
        }
        return dp[0, n - 1];
    }
}
