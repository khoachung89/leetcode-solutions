public class Solution
{
    public int[] NumberOfLines(int[] widths, string s)
    {
        int lines = 1, used = 0;
        foreach (char ch in s)
        {
            int w = widths[ch - 'a'];
            if (used + w > 100)
            {
                // letter does not fit: start a new line
                lines++;
                used = 0;
            }
            used += w;
        }
        return new[] { lines, used };
    }
}
