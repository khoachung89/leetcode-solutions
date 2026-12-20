public class Solution
{
    public int CollectTheCoins(int[] coins, int[][] edges)
    {
        int n = coins.Length;
        var adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        var deg = new int[n];
        foreach (var e in edges)
        {
            adj[e[0]].Add(e[1]);
            adj[e[1]].Add(e[0]);
            deg[e[0]]++;
            deg[e[1]]++;
        }
        var removed = new bool[n];

        // 1. Peel off leaves without coins, repeatedly.
        var queue = new Queue<int>();
        for (int u = 0; u < n; u++) if (deg[u] == 1 && coins[u] == 0) queue.Enqueue(u);
        while (queue.Count > 0)
        {
            int u = queue.Dequeue();
            removed[u] = true;
            foreach (int v in adj[u])
            {
                if (removed[v]) continue;
                deg[v]--;
                if (deg[v] == 1 && coins[v] == 0) queue.Enqueue(v);
            }
        }

        // 2. Two rounds of removing every remaining leaf.
        for (int round = 0; round < 2; round++)
        {
            var leaves = new List<int>();
            for (int u = 0; u < n; u++) if (!removed[u] && deg[u] == 1) leaves.Add(u);
            foreach (int u in leaves) removed[u] = true;
            foreach (int u in leaves)
                foreach (int v in adj[u])
                    if (!removed[v]) deg[v]--;
        }

        int remaining = 0;
        for (int u = 0; u < n; u++) if (!removed[u]) remaining++;
        return Math.Max(0, (remaining - 1) * 2);
    }
}
