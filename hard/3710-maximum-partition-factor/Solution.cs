public class Solution
{
    public int MaxPartitionFactor(int[][] points)
    {
        int n = points.Length;
        if (n == 2) return 0; // two single-point groups have no pair inside a group
        var dist = new int[n][];
        var set = new HashSet<int>();
        for (int i = 0; i < n; i++)
        {
            dist[i] = new int[n];
            for (int j = 0; j < n; j++)
            {
                dist[i][j] = Math.Abs(points[i][0] - points[j][0]) + Math.Abs(points[i][1] - points[j][1]);
                if (j > i) set.Add(dist[i][j]);
            }
        }
        var cands = set.OrderBy(x => x).ToArray();

        // can the points be 2-coloured so that every pair closer than d gets different colours?
        bool Bipartite(int d)
        {
            var color = Enumerable.Repeat(-1, n).ToArray();
            var stack = new Stack<int>();
            for (int s = 0; s < n; s++)
            {
                if (color[s] != -1) continue;
                color[s] = 0;
                stack.Push(s);
                while (stack.Count > 0)
                {
                    int u = stack.Pop();
                    for (int v = 0; v < n; v++)
                    {
                        if (v == u || dist[u][v] >= d) continue;
                        if (color[v] == -1)
                        {
                            color[v] = color[u] ^ 1;
                            stack.Push(v);
                        }
                        else if (color[v] == color[u]) return false;
                    }
                }
            }
            return true;
        }

        int lo = 0, hi = cands.Length - 1; // cands[0] is always feasible (no edges)
        while (lo < hi)
        {
            int mid = (lo + hi + 1) / 2;
            if (Bipartite(cands[mid])) lo = mid;
            else hi = mid - 1;
        }
        return cands[lo];
    }
}
