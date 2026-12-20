public class Solution
{
    public int LargestPathValue(string colors, int[][] edges)
    {
        int n = colors.Length;
        var adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        var indeg = new int[n];
        foreach (var e in edges)
        {
            adj[e[0]].Add(e[1]);
            indeg[e[1]]++;
        }
        // best[u * 26 + c]: most nodes of color c on a path that ends at u
        var best = new int[n * 26];
        var queue = new Queue<int>();
        for (int u = 0; u < n; u++) if (indeg[u] == 0) queue.Enqueue(u);
        int seen = 0, answer = 0;
        while (queue.Count > 0)
        {
            int u = queue.Dequeue();
            seen++;
            int c = colors[u] - 'a';
            best[u * 26 + c]++; // count u itself; every parent is already done
            answer = Math.Max(answer, best[u * 26 + c]);
            foreach (int v in adj[u])
            {
                for (int k = 0; k < 26; k++)
                    if (best[u * 26 + k] > best[v * 26 + k]) best[v * 26 + k] = best[u * 26 + k];
                if (--indeg[v] == 0) queue.Enqueue(v);
            }
        }
        return seen == n ? answer : -1; // unseen nodes lie on or behind a cycle
    }
}
