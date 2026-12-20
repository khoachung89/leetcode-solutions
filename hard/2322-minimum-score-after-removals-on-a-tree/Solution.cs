public class Solution
{
    public int MinimumScore(int[] nums, int[][] edges)
    {
        int n = nums.Length;
        var adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        foreach (var e in edges)
        {
            adj[e[0]].Add(e[1]);
            adj[e[1]].Add(e[0]);
        }
        // iterative DFS from node 0: entry/exit times and subtree XOR
        var tin = new int[n];
        var tout = new int[n];
        var sub = (int[])nums.Clone();
        var parent = new int[n];
        Array.Fill(parent, -1);
        var seen = new bool[n];
        int timer = 0;
        var stack = new Stack<(int V, bool Done)>();
        stack.Push((0, false));
        while (stack.Count > 0)
        {
            var (v, done) = stack.Pop();
            if (done)
            {
                tout[v] = timer++;
                if (parent[v] >= 0) sub[parent[v]] ^= sub[v];
                continue;
            }
            seen[v] = true;
            tin[v] = timer++;
            stack.Push((v, true));
            foreach (int u in adj[v])
            {
                if (!seen[u])
                {
                    parent[u] = v;
                    stack.Push((u, false));
                }
            }
        }
        int total = sub[0];
        bool IsAncestor(int a, int b) => tin[a] < tin[b] && tout[b] < tout[a];
        int best = int.MaxValue;
        // removing the edge above node i cuts off subtree i; try every pair of such cuts
        for (int i = 1; i < n; i++)
        {
            for (int j = i + 1; j < n; j++)
            {
                int x, y, z;
                if (IsAncestor(i, j)) { x = sub[j]; y = sub[i] ^ sub[j]; z = total ^ sub[i]; }
                else if (IsAncestor(j, i)) { x = sub[i]; y = sub[j] ^ sub[i]; z = total ^ sub[j]; }
                else { x = sub[i]; y = sub[j]; z = total ^ sub[i] ^ sub[j]; }
                int score = Math.Max(x, Math.Max(y, z)) - Math.Min(x, Math.Min(y, z));
                if (score < best) best = score;
            }
        }
        return best;
    }
}
