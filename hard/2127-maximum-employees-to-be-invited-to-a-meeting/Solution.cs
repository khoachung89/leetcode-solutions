public class Solution
{
    public int MaximumInvitations(int[] favorite)
    {
        int n = favorite.Length;
        var indeg = new int[n];
        foreach (int f in favorite) indeg[f]++;

        // Peel off the trees hanging on the cycles (Kahn's algorithm).
        // chain[v] = longest path of tree nodes that ends just before v.
        var chain = new int[n];
        var queue = new Queue<int>();
        for (int i = 0; i < n; i++) if (indeg[i] == 0) queue.Enqueue(i);
        while (queue.Count > 0)
        {
            int u = queue.Dequeue();
            int v = favorite[u];
            chain[v] = Math.Max(chain[v], chain[u] + 1);
            if (--indeg[v] == 0) queue.Enqueue(v);
        }

        // Whatever is left lies on cycles.
        int biggestCycle = 0;
        int pairsTotal = 0; // all 2-cycles with their two longest tails can sit together
        for (int i = 0; i < n; i++)
        {
            if (indeg[i] == 0) continue;
            int length = 0, j = i;
            while (indeg[j] != 0)
            {
                indeg[j] = 0; // mark visited
                length++;
                j = favorite[j];
            }
            if (length == 2) pairsTotal += 2 + chain[i] + chain[favorite[i]];
            else biggestCycle = Math.Max(biggestCycle, length);
        }
        return Math.Max(biggestCycle, pairsTotal);
    }
}
