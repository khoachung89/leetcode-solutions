public class Solution
{
    public int MinTrioDegree(int n, int[][] edges)
    {
        var adj = new bool[n + 1, n + 1];
        var deg = new int[n + 1];
        foreach (var e in edges)
        {
            adj[e[0], e[1]] = adj[e[1], e[0]] = true;
            deg[e[0]]++;
            deg[e[1]]++;
        }
        int best = int.MaxValue;
        foreach (var e in edges)
        {
            int u = e[0], v = e[1];
            // every common neighbour w closes a triangle u-v-w
            for (int w = 1; w <= n; w++)
                if (adj[u, w] && adj[v, w])
                    best = Math.Min(best, deg[u] + deg[v] + deg[w] - 6); // 2 inner edges per member
        }
        return best == int.MaxValue ? -1 : best;
    }
}
