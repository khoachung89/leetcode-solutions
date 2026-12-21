public class Solution
{
    public long InteractionCosts(int n, int[][] edges, int[] group)
    {
        // compress the group labels to 0..g-1
        var ids = new Dictionary<int, int>();
        var label = new int[n];
        for (int i = 0; i < n; i++)
        {
            if (!ids.TryGetValue(group[i], out int id)) { id = ids.Count; ids[group[i]] = id; }
            label[i] = id;
        }
        int g = ids.Count;
        var total = new long[g];
        foreach (int x in label) total[x]++;
        var adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        foreach (var e in edges)
        {
            adj[e[0]].Add(e[1]);
            adj[e[1]].Add(e[0]);
        }
        // iterative DFS order from node 0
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
                if (!seen[v]) { seen[v] = true; parent[v] = u; stack.Push(v); }
            }
        }
        // cnt[u * g + x]: members of group x inside the subtree of u
        var cnt = new long[(long)n * g];
        for (int u = 0; u < n; u++) cnt[(long)u * g + label[u]] = 1;
        long answer = 0;
        for (int k = order.Count - 1; k > 0; k--)
        {
            int v = order[k], p = parent[v];
            // the edge v-p lies on the path of every same-group pair it splits
            for (int x = 0; x < g; x++)
            {
                long c = cnt[(long)v * g + x];
                if (c != 0)
                {
                    answer += c * (total[x] - c);
                    cnt[(long)p * g + x] += c;
                }
            }
        }
        return answer;
    }
}
