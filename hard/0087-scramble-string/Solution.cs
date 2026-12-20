public class Solution
{
    public bool IsScramble(string s1, string s2)
    {
        int n = s1.Length;
        if (n != s2.Length) return false;
        // dp[length, i, j]: s1[i..i+length) can be scrambled into s2[j..j+length)
        var dp = new bool[n + 1, n, n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                dp[1, i, j] = s1[i] == s2[j];
        for (int length = 2; length <= n; length++)
        {
            for (int i = 0; i + length <= n; i++)
            {
                for (int j = 0; j + length <= n; j++)
                {
                    for (int k = 1; k < length; k++)
                    {
                        // size of the first piece of s1; pieces kept in order, or swapped
                        if ((dp[k, i, j] && dp[length - k, i + k, j + k]) ||
                            (dp[k, i, j + length - k] && dp[length - k, i + k, j]))
                        {
                            dp[length, i, j] = true;
                            break;
                        }
                    }
                }
            }
        }
        return dp[n, 0, 0];
    }
}
