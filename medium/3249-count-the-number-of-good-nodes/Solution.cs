public class Solution
{
    public int CountGoodNodes(int[][] edges)
    {
        int n = edges.Length + 1;
        var adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        foreach (var e in edges)
        {
            adj[e[0]].Add(e[1]);
            adj[e[1]].Add(e[0]);
        }
        var parent = new int[n];
        Array.Fill(parent, -1);
        parent[0] = 0;
        var order = new List<int>(n);
        var stack = new Stack<int>();
        stack.Push(0);
        while (stack.Count > 0)
        {
            int u = stack.Pop();
            order.Add(u);
            foreach (int v in adj[u])
            {
                if (parent[v] == -1)
                {
                    parent[v] = u;
                    stack.Push(v);
                }
            }
        }
        parent[0] = -1;

        var size = new int[n];
        Array.Fill(size, 1);
        var childSize = new int[n]; // size of the first child seen (0 = none yet)
        var good = new bool[n];
        Array.Fill(good, true);
        for (int k = n - 1; k >= 0; k--)
        {
            int u = order[k], p = parent[u];
            if (p < 0) continue;
            size[p] += size[u];
            if (childSize[p] == 0) childSize[p] = size[u];
            else if (childSize[p] != size[u]) good[p] = false;
        }
        return good.Count(g => g);
    }
}
