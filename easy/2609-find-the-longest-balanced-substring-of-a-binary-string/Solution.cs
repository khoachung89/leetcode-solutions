public class Solution
{
    public int FindTheLongestBalancedSubstring(string s)
    {
        int best = 0, i = 0, n = s.Length;
        while (i < n)
        {
            int zeros = 0, ones = 0;
            while (i < n && s[i] == '0') { zeros++; i++; }
            while (i < n && s[i] == '1') { ones++; i++; }
            best = Math.Max(best, 2 * Math.Min(zeros, ones));
        }
        return best;
    }
}
