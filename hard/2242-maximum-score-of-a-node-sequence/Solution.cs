public class Solution
{
    public int MaximumScore(int[] scores, int[][] edges)
    {
        int n = scores.Length;
        // For every node keep only its 3 best-scoring neighbours.
        var adj = new List<int>[n];
        for (int v = 0; v < n; v++) adj[v] = new List<int>();
        foreach (var e in edges)
        {
            adj[e[0]].Add(e[1]);
            adj[e[1]].Add(e[0]);
        }
        var top = new List<int>[n];
        for (int v = 0; v < n; v++)
            top[v] = adj[v].OrderByDescending(u => scores[u]).Take(3).ToList();

        int best = -1;
        // The edge (a, b) is the middle of the sequence x - a - b - y.
        foreach (var e in edges)
        {
            int a = e[0], b = e[1];
            foreach (int x in top[a])
            {
                if (x == b) continue;
                foreach (int y in top[b])
                {
                    if (y == a || y == x) continue;
                    best = Math.Max(best, scores[x] + scores[a] + scores[b] + scores[y]);
                }
            }
        }
        return best;
    }
}
