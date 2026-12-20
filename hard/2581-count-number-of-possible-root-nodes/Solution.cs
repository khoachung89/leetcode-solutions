public class Solution
{
    public int RootCount(int[][] edges, int[][] guesses, int k)
    {
        int n = edges.Length + 1;
        var adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        foreach (var e in edges)
        {
            adj[e[0]].Add(e[1]);
            adj[e[1]].Add(e[0]);
        }
        long Key(int u, int v) => (long)u * n + v;
        var guessed = new HashSet<long>(); // (parent, child) pairs Bob claims
        foreach (var g in guesses) guessed.Add(Key(g[0], g[1]));

        // Pass 1: root the tree at 0, get a parent array and a top-down order,
        // and count the guesses that are correct for root 0.
        var parent = new int[n];
        var seen = new bool[n];
        var order = new List<int> { 0 };
        parent[0] = -1;
        seen[0] = true;
        for (int i = 0; i < order.Count; i++)
        {
            int u = order[i];
            foreach (int v in adj[u])
            {
                if (seen[v]) continue;
                seen[v] = true;
                parent[v] = u;
                order.Add(v);
            }
        }
        var correct = new int[n];
        for (int i = 1; i < n; i++)
            if (guessed.Contains(Key(parent[order[i]], order[i]))) correct[0]++;

        // Pass 2 (rerooting): moving the root across edge u-v flips only that edge.
        int answer = 0;
        foreach (int v in order)
        {
            if (v != 0)
            {
                int u = parent[v];
                correct[v] = correct[u] - (guessed.Contains(Key(u, v)) ? 1 : 0) + (guessed.Contains(Key(v, u)) ? 1 : 0);
            }
            if (correct[v] >= k) answer++;
        }
        return answer;
    }
}
