public class Solution
{
    public IList<string> MaxNumOfSubstrings(string s)
    {
        var first = new int[26];
        var last = new int[26];
        Array.Fill(first, -1);
        Array.Fill(last, -1);
        for (int i = 0; i < s.Length; i++)
        {
            int c = s[i] - 'a';
            if (first[c] == -1) first[c] = i;
            last[c] = i;
        }
        // For each letter, the smallest valid substring that starts at its first occurrence.
        var intervals = new List<(int lo, int hi)>();
        for (int c = 0; c < 26; c++)
        {
            if (first[c] == -1) continue;
            int lo = first[c], hi = last[c];
            bool ok = true;
            for (int i = lo; i <= hi; i++)
            {
                int d = s[i] - 'a';
                if (first[d] < lo) { ok = false; break; }
                hi = Math.Max(hi, last[d]);
            }
            if (ok) intervals.Add((lo, hi));
        }
        // Valid intervals are nested or disjoint: take them by smallest right end.
        intervals.Sort((a, b) => a.hi.CompareTo(b.hi));
        var ans = new List<string>();
        int prevEnd = -1;
        foreach (var (lo, hi) in intervals)
        {
            if (lo > prevEnd)
            {
                ans.Add(s.Substring(lo, hi - lo + 1));
                prevEnd = hi;
            }
        }
        return ans;
    }
}
