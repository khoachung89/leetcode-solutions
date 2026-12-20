public class Solution
{
    public long MinimumFuelCost(int[][] roads, int seats)
    {
        int n = roads.Length + 1;
        var adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        foreach (var r in roads)
        {
            adj[r[0]].Add(r[1]);
            adj[r[1]].Add(r[0]);
        }

        // Iterative DFS from the capital: record a parent and a visiting order.
        var parent = new int[n];
        var seen = new bool[n];
        var order = new List<int>(n);
        var stack = new Stack<int>();
        stack.Push(0);
        seen[0] = true;
        parent[0] = -1;
        while (stack.Count > 0)
        {
            int u = stack.Pop();
            order.Add(u);
            foreach (int v in adj[u])
            {
                if (!seen[v])
                {
                    seen[v] = true;
                    parent[v] = u;
                    stack.Push(v);
                }
            }
        }

        // Children before parents: each node's subtree size is the number of
        // representatives crossing the edge to its parent, in ceil(size / seats) cars.
        var size = new int[n];
        Array.Fill(size, 1);
        long fuel = 0;
        for (int k = order.Count - 1; k >= 0; k--)
        {
            int u = order[k];
            if (u == 0) continue;
            fuel += (size[u] + seats - 1) / seats;
            size[parent[u]] += size[u];
        }
        return fuel;
    }
}
