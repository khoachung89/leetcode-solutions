public class Solution
{
    public int LongestIdealString(string s, int k)
    {
        var best = new int[26]; // best[c]: longest ideal subsequence ending with letter c
        foreach (char ch in s)
        {
            int c = ch - 'a';
            int lo = Math.Max(0, c - k), hi = Math.Min(25, c + k);
            int m = 0;
            for (int d = lo; d <= hi; d++) m = Math.Max(m, best[d]);
            best[c] = m + 1;
        }
        return best.Max();
    }
}
