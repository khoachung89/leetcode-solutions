public class Solution
{
    public int MagnificentSets(int n, int[][] edges)
    {
        var adj = new List<int>[n + 1];
        for (int i = 0; i <= n; i++) adj[i] = new List<int>();
        foreach (var e in edges)
        {
            adj[e[0]].Add(e[1]);
            adj[e[1]].Add(e[0]);
        }

        // label components
        var comp = new int[n + 1];
        int comps = 0;
        for (int s = 1; s <= n; s++)
        {
            if (comp[s] != 0) continue;
            comps++;
            comp[s] = comps;
            var stack = new Stack<int>();
            stack.Push(s);
            while (stack.Count > 0)
            {
                int u = stack.Pop();
                foreach (int v in adj[u])
                {
                    if (comp[v] == 0)
                    {
                        comp[v] = comps;
                        stack.Push(v);
                    }
                }
            }
        }

        var best = new int[comps + 1];
        var dist = new int[n + 1];
        var q = new int[n];
        for (int s = 1; s <= n; s++)
        {
            // BFS from s; the number of levels is the group count when s is in group 1
            Array.Fill(dist, -1);
            dist[s] = 0;
            int head = 0, tail = 0;
            q[tail++] = s;
            int levels = 1;
            while (head < tail)
            {
                int u = q[head++];
                foreach (int v in adj[u])
                {
                    if (dist[v] == -1)
                    {
                        dist[v] = dist[u] + 1;
                        levels = dist[v] + 1;
                        q[tail++] = v;
                    }
                    else if (dist[v] == dist[u])
                    {
                        return -1; // odd cycle: not bipartite
                    }
                }
            }
            best[comp[s]] = Math.Max(best[comp[s]], levels);
        }
        return best.Sum();
    }
}
