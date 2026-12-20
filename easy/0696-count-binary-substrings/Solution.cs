public class Solution
{
    public int CountBinarySubstrings(string s)
    {
        // Between two neighbouring runs of lengths prev and cur, exactly
        // min(prev, cur) valid substrings straddle the boundary.
        int total = 0, prev = 0, cur = 1;
        for (int i = 1; i < s.Length; i++)
        {
            if (s[i] == s[i - 1]) cur++;
            else
            {
                total += Math.Min(prev, cur);
                prev = cur;
                cur = 1;
            }
        }
        return total + Math.Min(prev, cur);
    }
}
