public class Solution
{
    private int[] parent = Array.Empty<int>();

    private int Find(int x)
    {
        while (parent[x] != x)
        {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    public int NumberOfGoodPaths(int[] vals, int[][] edges)
    {
        int n = vals.Length;
        var adj = new List<int>[n];
        for (int v = 0; v < n; v++) adj[v] = new List<int>();
        foreach (var e in edges)
        {
            adj[e[0]].Add(e[1]);
            adj[e[1]].Add(e[0]);
        }
        parent = Enumerable.Range(0, n).ToArray();
        var order = Enumerable.Range(0, n).ToArray();
        Array.Sort(order, (a, b) => vals[a].CompareTo(vals[b]));
        long answer = n; // every single node is a good path by itself
        int i = 0;
        while (i < n)
        {
            int j = i;
            while (j < n && vals[order[j]] == vals[order[i]]) j++;
            // Activate this value: join each node with neighbours whose value is not larger.
            for (int t = i; t < j; t++)
            {
                int u = order[t];
                foreach (int w in adj[u])
                {
                    if (vals[w] <= vals[u])
                    {
                        int ru = Find(u), rw = Find(w);
                        if (ru != rw) parent[ru] = rw;
                    }
                }
            }
            // Nodes of this value in one component are pairwise connected through smaller-or-equal values.
            var count = new Dictionary<int, long>();
            for (int t = i; t < j; t++)
            {
                int r = Find(order[t]);
                count[r] = count.GetValueOrDefault(r) + 1;
            }
            foreach (long c in count.Values) answer += c * (c - 1) / 2;
            i = j;
        }
        return (int)answer;
    }
}
