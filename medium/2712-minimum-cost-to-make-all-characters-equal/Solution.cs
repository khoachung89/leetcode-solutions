public class Solution
{
    public long MinimumCost(string s)
    {
        int n = s.Length;
        long total = 0;
        for (int i = 1; i < n; i++)
        {
            // fix the boundary by flipping the prefix s[:i] or the suffix s[i:]
            if (s[i] != s[i - 1]) total += Math.Min(i, n - i);
        }
        return total;
    }
}
