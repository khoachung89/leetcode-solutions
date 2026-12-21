public class Solution
{
    public int MaxWeight(int n, int[][] edges, int k, int t)
    {
        // reach[v * t + s] is true when a path with the current number of edges ends at v with weight s < t
        var reach = new bool[n * t];
        for (int v = 0; v < n; v++) reach[v * t] = true;
        for (int step = 0; step < k; step++)
        {
            var nxt = new bool[n * t];
            foreach (var e in edges)
            {
                int u = e[0], v = e[1], w = e[2];
                for (int s = 0; s + w < t; s++)
                    if (reach[u * t + s]) nxt[v * t + s + w] = true;
            }
            reach = nxt;
        }
        int best = -1;
        for (int v = 0; v < n; v++)
            for (int s = t - 1; s > best; s--)
                if (reach[v * t + s]) { best = s; break; }
        return best;
    }
}
