public class Solution
{
    public int[] GetCoprimes(int[] nums, int[][] edges)
    {
        int n = nums.Length;
        var adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        foreach (var e in edges) { adj[e[0]].Add(e[1]); adj[e[1]].Add(e[0]); }
        var coprime = new List<int>[51];
        for (int v = 0; v <= 50; v++)
        {
            coprime[v] = new List<int>();
            for (int w = 1; w <= 50; w++) if (Gcd(v, w) == 1) coprime[v].Add(w);
        }
        var stacks = new List<(int node, int depth)>[51];
        for (int v = 0; v <= 50; v++) stacks[v] = new List<(int, int)>();
        var ans = new int[n];
        Array.Fill(ans, -1);
        var depth = new int[n];
        var todo = new Stack<(int u, int parent, bool entering)>();
        todo.Push((0, -1, true));
        while (todo.Count > 0)
        {
            var (u, parent, entering) = todo.Pop();
            var mine = stacks[nums[u]];
            if (!entering) { mine.RemoveAt(mine.Count - 1); continue; }
            int bestDepth = -1;
            foreach (int w in coprime[nums[u]])
            {
                var st = stacks[w];
                if (st.Count > 0 && st[st.Count - 1].depth > bestDepth)
                {
                    bestDepth = st[st.Count - 1].depth;
                    ans[u] = st[st.Count - 1].node;
                }
            }
            mine.Add((u, depth[u]));
            todo.Push((u, parent, false));
            foreach (int v in adj[u])
            {
                if (v != parent) { depth[v] = depth[u] + 1; todo.Push((v, u, true)); }
            }
        }
        return ans;
    }

    private static int Gcd(int a, int b)
    {
        while (b != 0) { int t = a % b; a = b; b = t; }
        return a;
    }
}
