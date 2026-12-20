public class Solution
{
    private const int MOD = 1_000_000_007;

    public int ColorTheGrid(int m, int n)
    {
        // Every valid colouring of one column of height m (no two vertical neighbours equal).
        var cols = new List<int[]>();
        Build(new List<int>(), m, cols);
        int k = cols.Count;
        // Two columns may stand side by side when no row repeats a colour.
        var nxt = new List<int>[k];
        for (int i = 0; i < k; i++)
        {
            nxt[i] = new List<int>();
            for (int j = 0; j < k; j++)
            {
                bool ok = true;
                for (int r = 0; r < m; r++)
                    if (cols[i][r] == cols[j][r]) { ok = false; break; }
                if (ok) nxt[i].Add(j);
            }
        }
        var ways = new long[k];
        Array.Fill(ways, 1L); // first column
        for (int step = 1; step < n; step++)
        {
            var next = new long[k];
            for (int i = 0; i < k; i++)
            {
                if (ways[i] == 0) continue;
                foreach (int j in nxt[i]) next[j] = (next[j] + ways[i]) % MOD;
            }
            ways = next;
        }
        long total = 0;
        foreach (long w in ways) total = (total + w) % MOD;
        return (int)total;
    }

    private static void Build(List<int> col, int m, List<int[]> cols)
    {
        if (col.Count == m)
        {
            cols.Add(col.ToArray());
            return;
        }
        for (int c = 0; c < 3; c++)
        {
            if (col.Count == 0 || col[col.Count - 1] != c)
            {
                col.Add(c);
                Build(col, m, cols);
                col.RemoveAt(col.Count - 1);
            }
        }
    }
}
