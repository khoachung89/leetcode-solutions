public class Solution
{
    public int MinReorder(int n, int[][] connections)
    {
        // Store each road in both directions; the flag is 1 when the stored direction is the road's own.
        var adj = new List<(int to, int away)>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<(int, int)>();
        foreach (var c in connections)
        {
            adj[c[0]].Add((c[1], 1));
            adj[c[1]].Add((c[0], 0));
        }
        var seen = new bool[n];
        seen[0] = true;
        var queue = new Queue<int>();
        queue.Enqueue(0);
        int flips = 0;
        while (queue.Count > 0)
        {
            int u = queue.Dequeue();
            foreach (var (v, away) in adj[u])
            {
                if (seen[v]) continue;
                seen[v] = true;
                flips += away;
                queue.Enqueue(v);
            }
        }
        return flips;
    }
}
