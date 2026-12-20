public class Solution
{
    public int LongestCycle(int[] edges)
    {
        int n = edges.Length;
        var stamp = new int[n]; // global visit time, 0 = never visited
        int time = 1, best = -1;
        for (int start = 0; start < n; start++)
        {
            if (stamp[start] != 0) continue;
            int first = time; // every node of this walk gets a stamp >= first
            int u = start;
            while (u != -1 && stamp[u] == 0)
            {
                stamp[u] = time++;
                u = edges[u];
            }
            // Reached a node stamped during this same walk: that is a new cycle.
            if (u != -1 && stamp[u] >= first) best = Math.Max(best, time - stamp[u]);
        }
        return best;
    }
}
