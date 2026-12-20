public class Solution
{
    public int[] SumOfDistancesInTree(int n, int[][] edges)
    {
        var adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        foreach (var e in edges)
        {
            adj[e[0]].Add(e[1]);
            adj[e[1]].Add(e[0]);
        }
        // Iterative DFS from node 0: order lists every node after its parent.
        var parent = new int[n];
        Array.Fill(parent, -1);
        var seen = new bool[n];
        var order = new List<int>(n);
        var stack = new Stack<int>();
        stack.Push(0);
        seen[0] = true;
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
        // Pass 1 (children before parents): subtree sizes and the answer for root 0.
        var size = new int[n];
        Array.Fill(size, 1);
        var down = new int[n]; // sum of distances from u to the nodes in its subtree
        for (int i = n - 1; i >= 0; i--)
        {
            int u = order[i];
            int p = parent[u];
            if (p != -1)
            {
                size[p] += size[u];
                down[p] += down[u] + size[u];
            }
        }
        // Pass 2 (parents before children): move the root across each edge.
        var ans = new int[n];
        ans[0] = down[0];
        foreach (int u in order)
        {
            int p = parent[u];
            // size[u] nodes get 1 closer, the other n - size[u] get 1 farther.
            if (p != -1) ans[u] = ans[p] - size[u] + (n - size[u]);
        }
        return ans;
    }
}
