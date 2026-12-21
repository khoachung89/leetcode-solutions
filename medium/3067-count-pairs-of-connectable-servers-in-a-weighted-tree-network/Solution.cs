public class Solution
{
    public int[] CountPairsOfConnectableServers(int[][] edges, int signalSpeed)
    {
        int n = edges.Length + 1;
        var adj = new List<(int to, int w)>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<(int, int)>();
        foreach (var e in edges)
        {
            adj[e[0]].Add((e[1], e[2]));
            adj[e[1]].Add((e[0], e[2]));
        }

        // nodes of the branch rooted at start whose distance is divisible
        int Count(int start, int parent, long dist)
        {
            int cnt = 0;
            var stack = new Stack<(int u, int p, long d)>();
            stack.Push((start, parent, dist));
            while (stack.Count > 0)
            {
                var (u, p, d) = stack.Pop();
                if (d % signalSpeed == 0) cnt++;
                foreach (var (v, w) in adj[u])
                    if (v != p) stack.Push((v, u, d + w));
            }
            return cnt;
        }

        var ans = new int[n];
        for (int c = 0; c < n; c++)
        {
            int seen = 0; // good nodes in branches already processed
            foreach (var (v, w) in adj[c])
            {
                int k = Count(v, c, w);
                ans[c] += seen * k; // pair each with the earlier branches
                seen += k;
            }
        }
        return ans;
    }
}
