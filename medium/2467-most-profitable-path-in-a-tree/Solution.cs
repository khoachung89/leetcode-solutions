public class Solution
{
    public int MostProfitablePath(int[][] edges, int bob, int[] amount)
    {
        int n = amount.Length;
        var adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        foreach (var e in edges)
        {
            adj[e[0]].Add(e[1]);
            adj[e[1]].Add(e[0]);
        }

        // BFS from the root: parent and depth (= the second Alice reaches the node).
        var parent = new int[n];
        var depth = new int[n];
        var seen = new bool[n];
        var order = new List<int> { 0 };
        parent[0] = -1;
        seen[0] = true;
        for (int head = 0; head < order.Count; head++)
        {
            int u = order[head];
            foreach (int v in adj[u])
            {
                if (seen[v]) continue;
                seen[v] = true;
                parent[v] = u;
                depth[v] = depth[u] + 1;
                order.Add(v);
            }
        }

        // Bob walks straight up to the root; record when he reaches each node.
        var bobTime = new int[n];
        Array.Fill(bobTime, n + 1);
        for (int node = bob, t = 0; node != -1; node = parent[node], t++) bobTime[node] = t;

        // Alice's income at each node, in BFS order so the parent is done first.
        var income = new int[n];
        int best = int.MinValue;
        foreach (int u in order)
        {
            int gain;
            if (depth[u] < bobTime[u]) gain = amount[u]; // Alice arrives first
            else if (depth[u] == bobTime[u]) gain = amount[u] / 2; // same second: split (amounts are even)
            else gain = 0; // Bob already opened the gate
            income[u] = gain + (u != 0 ? income[parent[u]] : 0);
            if (u != 0 && adj[u].Count == 1) best = Math.Max(best, income[u]); // a leaf
        }
        return best;
    }
}
