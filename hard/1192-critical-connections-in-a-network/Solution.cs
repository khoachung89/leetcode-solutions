public class Solution
{
    public IList<IList<int>> CriticalConnections(int n, IList<IList<int>> connections)
    {
        var adj = new List<(int To, int Edge)>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<(int, int)>();
        for (int e = 0; e < connections.Count; e++)
        {
            int a = connections[e][0], b = connections[e][1];
            adj[a].Add((b, e));
            adj[b].Add((a, e));
        }
        var disc = new int[n]; // discovery time
        var low = new int[n];  // earliest time reachable using one back edge
        Array.Fill(disc, -1);
        var bridges = new List<IList<int>>();
        int timer = 0;
        // iterative DFS frames: node, edge id used to enter it, next adjacency index
        var node = new int[n];
        var parentEdge = new int[n];
        var next = new int[n];
        for (int root = 0; root < n; root++)
        {
            if (disc[root] != -1) continue;
            disc[root] = low[root] = timer++;
            int top = 0;
            node[0] = root; parentEdge[0] = -1; next[0] = 0;
            while (top >= 0)
            {
                int u = node[top];
                if (next[top] < adj[u].Count)
                {
                    var (v, e) = adj[u][next[top]++];
                    if (e == parentEdge[top]) continue;
                    if (disc[v] == -1)
                    {
                        disc[v] = low[v] = timer++;
                        top++;
                        node[top] = v; parentEdge[top] = e; next[top] = 0;
                    }
                    else low[u] = Math.Min(low[u], disc[v]); // back edge
                }
                else
                {
                    top--;
                    if (top >= 0)
                    {
                        int p = node[top];
                        low[p] = Math.Min(low[p], low[u]);
                        if (low[u] > disc[p]) bridges.Add(new List<int> { p, u }); // u's subtree cannot climb above p
                    }
                }
            }
        }
        return bridges;
    }
}
