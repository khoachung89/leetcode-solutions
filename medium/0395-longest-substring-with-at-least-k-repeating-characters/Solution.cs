public class Solution
{
    public int LongestSubstring(string s, int k)
    {
        return Solve(s, k, 0, s.Length);
    }

    // Longest valid substring inside s[lo, hi).
    private static int Solve(string s, int k, int lo, int hi)
    {
        if (hi - lo < k) return 0;
        var count = new int[26];
        for (int i = lo; i < hi; i++) count[s[i] - 'a']++;
        int best = 0, start = lo;
        bool split = false;
        for (int i = lo; i < hi; i++)
        {
            // A letter that occurs fewer than k times here can never be inside
            // an answer, so it cuts the range into independent pieces.
            if (count[s[i] - 'a'] < k)
            {
                split = true;
                best = Math.Max(best, Solve(s, k, start, i));
                start = i + 1;
            }
        }
        if (!split) return hi - lo;
        return Math.Max(best, Solve(s, k, start, hi));
    }
}
