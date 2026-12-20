public class Solution
{
    public bool IsPrintable(int[][] targetGrid)
    {
        int m = targetGrid.Length, n = targetGrid[0].Length;
        var box = new Dictionary<int, int[]>(); // colour -> top, left, bottom, right
        for (int r = 0; r < m; r++)
        {
            for (int c = 0; c < n; c++)
            {
                int col = targetGrid[r][c];
                if (!box.TryGetValue(col, out var b)) box[col] = new[] { r, c, r, c };
                else
                {
                    b[0] = Math.Min(b[0], r);
                    b[1] = Math.Min(b[1], c);
                    b[2] = Math.Max(b[2], r);
                    b[3] = Math.Max(b[3], c);
                }
            }
        }
        // edge a -> b: a must be printed before b
        var after = new Dictionary<int, HashSet<int>>();
        var indeg = new Dictionary<int, int>();
        foreach (int col in box.Keys) { after[col] = new HashSet<int>(); indeg[col] = 0; }
        foreach (var (a, b) in box)
        {
            for (int r = b[0]; r <= b[2]; r++)
            {
                for (int c = b[1]; c <= b[3]; c++)
                {
                    int other = targetGrid[r][c];
                    if (other != a && after[a].Add(other)) indeg[other]++;
                }
            }
        }
        // Kahn's algorithm: printable iff no cycle
        var stack = new Stack<int>(indeg.Where(kv => kv.Value == 0).Select(kv => kv.Key));
        int done = 0;
        while (stack.Count > 0)
        {
            int a = stack.Pop();
            done++;
            foreach (int b in after[a])
            {
                if (--indeg[b] == 0) stack.Push(b);
            }
        }
        return done == box.Count;
    }
}
