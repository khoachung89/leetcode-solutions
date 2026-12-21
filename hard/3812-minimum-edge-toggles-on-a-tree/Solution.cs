public class Solution
{
    public IList<int> MinimumFlips(int n, int[][] edges, string start, string target)
    {
        var need = new int[n];
        int odd = 0;
        for (int i = 0; i < n; i++)
        {
            need[i] = start[i] != target[i] ? 1 : 0;
            odd ^= need[i];
        }
        if (odd == 1) return new List<int> { -1 };
        var adj = new List<(int To, int Edge)>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<(int, int)>();
        for (int i = 0; i < edges.Length; i++)
        {
            adj[edges[i][0]].Add((edges[i][1], i));
            adj[edges[i][1]].Add((edges[i][0], i));
        }
        var parent = new int[n];
        var parentEdge = new int[n];
        var visited = new bool[n];
        var order = new List<int> { 0 };
        var stack = new Stack<int>();
        stack.Push(0);
        visited[0] = true;
        while (stack.Count > 0)
        {
            int u = stack.Pop();
            foreach (var (v, i) in adj[u])
            {
                if (visited[v]) continue;
                visited[v] = true;
                parent[v] = u;
                parentEdge[v] = i;
                order.Add(v);
                stack.Push(v);
            }
        }
        var chosen = new List<int>();
        for (int k = order.Count - 1; k > 0; k--)
        {
            int u = order[k];
            if (need[u] == 1)
            {
                chosen.Add(parentEdge[u]);
                need[parent[u]] ^= 1;
            }
        }
        chosen.Sort();
        return chosen;
    }
}
