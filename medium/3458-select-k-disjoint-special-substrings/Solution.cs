public class Solution
{
    public bool MaxSubstringLength(string s, int k)
    {
        if (k == 0) return true;
        int n = s.Length;
        var first = Enumerable.Repeat(-1, 26).ToArray();
        var last = new int[26];
        for (int i = 0; i < n; i++)
        {
            int c = s[i] - 'a';
            if (first[c] == -1) first[c] = i;
            last[c] = i;
        }
        var intervals = new List<(int start, int end)>();
        for (int ch = 0; ch < 26; ch++)
        {
            if (first[ch] == -1) continue;
            int start = first[ch], end = last[ch];
            bool ok = true;
            for (int i = start; i <= end; i++)
            {
                int c = s[i] - 'a';
                if (first[c] < start) { ok = false; break; }
                end = Math.Max(end, last[c]);
            }
            if (ok && !(start == 0 && end == n - 1)) intervals.Add((start, end));
        }
        intervals.Sort((x, y) => x.end.CompareTo(y.end));
        int count = 0, prevEnd = -1;
        foreach (var (start, end) in intervals)
        {
            if (start > prevEnd) { count++; prevEnd = end; }
        }
        return count >= k;
    }
}
