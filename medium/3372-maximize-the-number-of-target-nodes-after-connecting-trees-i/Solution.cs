public class Solution
{
    public int[] MaxTargetNodes(int[][] edges1, int[][] edges2, int k)
    {
        int[] first = Within(edges1, k);
        int best2 = Within(edges2, k - 1).Max();
        return first.Select(c => c + best2).ToArray();
    }

    private static int[] Within(int[][] edges, int limit)
    {
        int n = edges.Length + 1;
        var adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        foreach (var e in edges)
        {
            adj[e[0]].Add(e[1]);
            adj[e[1]].Add(e[0]);
        }
        var res = new int[n];
        if (limit < 0) return res;
        var dist = new int[n];
        var queue = new int[n];
        for (int s = 0; s < n; s++)
        {
            Array.Fill(dist, -1);
            dist[s] = 0;
            int head = 0, tail = 0;
            queue[tail++] = s;
            while (head < tail)
            {
                int u = queue[head++];
                if (dist[u] == limit) continue;
                foreach (int v in adj[u])
                {
                    if (dist[v] >= 0) continue;
                    dist[v] = dist[u] + 1;
                    queue[tail++] = v;
                }
            }
            res[s] = tail; // every node pushed is within the limit
        }
        return res;
    }
}
