public class Solution
{
    // best value per column among the given (value, col) cells, then the three best columns
    private static List<(long v, int c)> Top3(IEnumerable<(long v, int c)> cells)
    {
        var best = new Dictionary<int, long>();
        foreach (var (v, c) in cells)
            if (!best.TryGetValue(c, out long old) || v > old) best[c] = v;
        return best.Select(kv => (v: kv.Value, c: kv.Key))
                   .OrderByDescending(t => t.v).ThenByDescending(t => t.c)
                   .Take(3).ToList();
    }

    public long MaximumValueSum(int[][] board)
    {
        int m = board.Length;
        var rows = board.Select(r => Top3(r.Select((v, c) => ((long)v, c)))).ToArray();
        // pre[i]: three best columns over rows 0..i; suf[i]: over rows i..m-1
        var pre = new List<(long v, int c)>[m];
        var suf = new List<(long v, int c)>[m];
        pre[0] = rows[0];
        for (int i = 1; i < m; i++) pre[i] = Top3(pre[i - 1].Concat(rows[i]));
        suf[m - 1] = rows[m - 1];
        for (int i = m - 2; i >= 0; i--) suf[i] = Top3(suf[i + 1].Concat(rows[i]));
        long best = long.MinValue;
        for (int i = 1; i < m - 1; i++)
            foreach (var (v2, c2) in rows[i])
                foreach (var (v1, c1) in pre[i - 1])
                {
                    if (c1 == c2) continue;
                    foreach (var (v3, c3) in suf[i + 1])
                    {
                        if (c3 == c1 || c3 == c2) continue;
                        best = Math.Max(best, v1 + v2 + v3);
                    }
                }
        return best;
    }
}
