public class Solution
{
    public int NumDistinct(string s, string t)
    {
        int n = t.Length;
        // dp[j] = number of ways to form t[..j] from the part of s read so far.
        // Cells that overflow can never feed the final answer (it fits in 32 bits),
        // so unchecked wrap-around in them is harmless.
        var dp = new long[n + 1];
        dp[0] = 1; // the empty prefix can always be formed, in exactly one way
        unchecked
        {
            foreach (char c in s)
            {
                // Right to left, so dp[j - 1] still holds the value before this character.
                for (int j = n; j >= 1; j--)
                {
                    if (t[j - 1] == c) dp[j] += dp[j - 1];
                }
            }
        }
        return (int)dp[n];
    }
}
