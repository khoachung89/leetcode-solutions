public class Solution
{
    public int MinOperations(string s1, string s2, int x)
    {
        var pos = new List<int>();
        for (int i = 0; i < s1.Length; i++) if (s1[i] != s2[i]) pos.Add(i);
        int m = pos.Count;
        if (m % 2 == 1) return -1; // every operation flips two bits
        if (m == 0) return 0;
        // costs are doubled so that "half of x" per mismatch stays an integer
        int prev2 = 0, prev1 = x; // dp[0] = 0, dp[1] = x
        for (int i = 2; i <= m; i++)
        {
            int cur = Math.Min(prev1 + x, prev2 + 2 * (pos[i - 1] - pos[i - 2]));
            prev2 = prev1;
            prev1 = cur;
        }
        return prev1 / 2;
    }
}
