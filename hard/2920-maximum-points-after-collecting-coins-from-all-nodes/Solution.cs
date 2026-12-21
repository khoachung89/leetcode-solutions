public class Solution
{
    private const int MaxHalvings = 14; // coins <= 10^4 < 2^14, so 14 halvings make every value 0

    public int MaximumPoints(int[][] edges, int[] coins, int k)
    {
        int n = coins.Length;
        var adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        foreach (var e in edges)
        {
            adj[e[0]].Add(e[1]);
            adj[e[1]].Add(e[0]);
        }
        // BFS order from the root, so children come after their parent.
        var parent = new int[n];
        Array.Fill(parent, -1);
        var order = new List<int> { 0 };
        var seen = new bool[n];
        seen[0] = true;
        for (int i = 0; i < order.Count; i++)
        {
            int u = order[i];
            foreach (int v in adj[u])
            {
                if (!seen[v])
                {
                    seen[v] = true;
                    parent[v] = u;
                    order.Add(v);
                }
            }
        }
        int S = MaxHalvings + 1;
        // childSum[u * S + j] = sum of best[c][j] over the children c of u.
        var childSum = new long[n * S];
        var row = new long[S];
        long rootBest = 0;
        for (int i = n - 1; i >= 0; i--)
        {
            int u = order[i];
            int b = u * S;
            for (int j = 0; j < S; j++)
            {
                int nj = Math.Min(j + 1, MaxHalvings);
                long keep = (coins[u] >> j) - k + childSum[b + j]; // first way: lose k
                long halve = (coins[u] >> (j + 1)) + childSum[b + nj]; // second way: halve the subtree
                row[j] = Math.Max(keep, halve);
            }
            if (u == 0) rootBest = row[0];
            int p = parent[u];
            if (p >= 0)
            {
                int pb = p * S;
                for (int j = 0; j < S; j++) childSum[pb + j] += row[j];
            }
        }
        return (int)rootBest;
    }
}
