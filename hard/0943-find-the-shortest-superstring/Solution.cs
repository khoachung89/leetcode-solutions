public class Solution
{
    public string ShortestSuperstring(string[] words)
    {
        // A word inside another word comes for free; drop it (and duplicates).
        var all = words;
        var ws = all.Where((w, i) => !all.Where((v, j) => j != i && v.Contains(w) && (w != v || j < i)).Any()).ToArray();
        int n = ws.Length;
        var ov = new int[n, n];
        for (int a = 0; a < n; a++)
            for (int b = 0; b < n; b++)
                ov[a, b] = Overlap(ws[a], ws[b]);
        // dp[mask, i]: most letters saved by overlaps over an order of the words in mask ending with i
        int full = (1 << n) - 1;
        var dp = new int[1 << n, n];
        var parent = new int[1 << n, n];
        for (int mask = 0; mask <= full; mask++)
            for (int i = 0; i < n; i++) { dp[mask, i] = -1; parent[mask, i] = -1; }
        for (int i = 0; i < n; i++) dp[1 << i, i] = 0;
        for (int mask = 1; mask <= full; mask++)
            for (int i = 0; i < n; i++)
            {
                if (dp[mask, i] < 0) continue;
                for (int j = 0; j < n; j++)
                {
                    if (((mask >> j) & 1) == 1) continue;
                    int nxt = mask | (1 << j), val = dp[mask, i] + ov[i, j];
                    if (val > dp[nxt, j]) { dp[nxt, j] = val; parent[nxt, j] = i; }
                }
            }
        // walk the parents back from the best last word
        int last = 0;
        for (int i = 1; i < n; i++) if (dp[full, i] > dp[full, last]) last = i;
        var order = new List<int>();
        for (int mask = full; last != -1;)
        {
            order.Add(last);
            int prev = parent[mask, last];
            mask ^= 1 << last;
            last = prev;
        }
        order.Reverse();
        var sb = new System.Text.StringBuilder(ws[order[0]]);
        for (int k = 1; k < order.Count; k++) sb.Append(ws[order[k]].Substring(ov[order[k - 1], order[k]]));
        return sb.ToString();
    }

    // longest suffix of a that is a prefix of b
    private static int Overlap(string a, string b)
    {
        for (int k = Math.Min(a.Length, b.Length) - 1; k > 0; k--)
            if (a.EndsWith(b.Substring(0, k), StringComparison.Ordinal)) return k;
        return 0;
    }
}
