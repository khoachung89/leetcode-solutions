public class Solution
{
    public int MinOperations(string s)
    {
        int n = s.Length;
        bool sorted = true;
        for (int i = 0; i + 1 < n; i++) if (s[i] > s[i + 1]) sorted = false;
        if (sorted) return 0;
        if (n == 2) return -1; // only single characters may be sorted
        char lo = s.Min(), hi = s.Max();
        // One operation iff the first is the minimum or the last is the maximum.
        if (s[0] == lo || s[n - 1] == hi) return 1;
        // Two operations if the minimum occurs before the end or the maximum after the start.
        if (s.IndexOf(lo) < n - 1 || s.LastIndexOf(hi) > 0) return 2;
        return 3;
    }
}
