public class Solution
{
    private int[] values;
    private List<(int to, int time)>[] adj;
    private int[] visits; // how many times the current path is on each node
    private int best;

    public int MaximalPathQuality(int[] values, int[][] edges, int maxTime)
    {
        int n = values.Length;
        this.values = values;
        adj = new List<(int, int)>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<(int, int)>();
        foreach (var e in edges)
        {
            adj[e[0]].Add((e[1], e[2]));
            adj[e[1]].Add((e[0], e[2]));
        }
        visits = new int[n];
        visits[0] = 1;
        best = 0;
        Dfs(0, maxTime, values[0]);
        return best;
    }

    private void Dfs(int node, int timeLeft, int quality)
    {
        if (node == 0) best = Math.Max(best, quality);
        foreach (var (nxt, t) in adj[node])
        {
            if (t > timeLeft) continue;
            int gain = visits[nxt] == 0 ? values[nxt] : 0;
            visits[nxt]++;
            Dfs(nxt, timeLeft - t, quality + gain);
            visits[nxt]--;
        }
    }
}
