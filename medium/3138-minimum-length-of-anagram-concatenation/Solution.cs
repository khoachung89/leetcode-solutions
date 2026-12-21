public class Solution
{
    public int MinAnagramLength(string s)
    {
        int n = s.Length;
        for (int d = 1; d <= n; d++)
        {
            if (n % d == 0 && Works(s, d)) return d;
        }
        return n;
    }

    private static bool Works(string s, int d)
    {
        var first = new int[26];
        for (int i = 0; i < d; i++) first[s[i] - 'a']++;
        for (int start = d; start < s.Length; start += d)
        {
            var cur = new int[26];
            for (int i = start; i < start + d; i++) cur[s[i] - 'a']++;
            for (int c = 0; c < 26; c++) if (cur[c] != first[c]) return false;
        }
        return true;
    }
}
