public class Solution
{
    public int MinFlips(string s)
    {
        int n = s.Length;
        int ones = 0;
        foreach (char ch in s) if (ch == '1') ones++;
        int zeros = n - ones;
        // coherent strings: all ones, at most one '1', or '1' + zeros + '1'
        int best = Math.Min(zeros, Math.Max(ones - 1, 0));
        if (n >= 2)
        {
            int first = s[0] == '1' ? 1 : 0;
            int last = s[n - 1] == '1' ? 1 : 0;
            best = Math.Min(best, (1 - first) + (1 - last) + (ones - first - last));
        }
        return best;
    }
}
