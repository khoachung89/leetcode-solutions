public class Solution
{
    public int LongestPalindrome(string[] words)
    {
        var count = new Dictionary<string, int>();
        foreach (var w in words) count[w] = count.GetValueOrDefault(w) + 1;
        int length = 0;
        bool hasCenter = false;
        foreach (var (w, c) in count)
        {
            if (w[0] == w[1])
            {
                length += (c / 2) * 4;
                if (c % 2 == 1) hasCenter = true;
            }
            else if (w[0] < w[1])
            {
                string rev = new string(new[] { w[1], w[0] });
                length += Math.Min(c, count.GetValueOrDefault(rev)) * 4;
            }
        }
        return length + (hasCenter ? 2 : 0);
    }
}
