public class Solution
{
    private List<int>[] positions = Array.Empty<List<int>>();
    private int n;

    public int LongestBalanced(string s)
    {
        n = s.Length;
        int ones = s.Count(ch => ch == '1');
        int zeros = n - ones;
        // prefix balance (ones minus zeros); positions[v + n] = indexes with balance v, increasing
        positions = new List<int>[2 * n + 1];
        for (int i = 0; i <= 2 * n; i++) positions[i] = new List<int>();
        var pref = new int[n + 1];
        positions[n].Add(0);
        for (int i = 1; i <= n; i++)
        {
            pref[i] = pref[i - 1] + (s[i - 1] == '1' ? 1 : -1);
            positions[pref[i] + n].Add(i);
        }
        int best = 0;
        for (int r = 1; r <= n; r++)
        {
            // already balanced
            int l = Earliest(pref[r], r, n);
            if (l >= 0) best = Math.Max(best, r - l);
            // one extra '1': swap it with a '0' outside, needs length <= 2 * zeros
            l = Earliest(pref[r] - 2, r, 2 * zeros);
            if (l >= 0) best = Math.Max(best, r - l);
            // one extra '0': swap it with a '1' outside, needs length <= 2 * ones
            l = Earliest(pref[r] + 2, r, 2 * ones);
            if (l >= 0) best = Math.Max(best, r - l);
        }
        return best;
    }

    // smallest l < r with pref[l] == target and r - l <= maxLen, or -1
    private int Earliest(int target, int r, int maxLen)
    {
        int idx = target + n;
        if (idx < 0 || idx > 2 * n) return -1;
        var list = positions[idx];
        int lo = 0, hi = list.Count;
        while (lo < hi)
        {
            int mid = (lo + hi) / 2;
            if (list[mid] < r - maxLen) lo = mid + 1;
            else hi = mid;
        }
        return lo < list.Count && list[lo] < r ? list[lo] : -1;
    }
}
