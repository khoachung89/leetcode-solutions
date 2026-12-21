public class Solution
{
    public long[] EarliestActivationTimes(int n, int[][] edges, int[] requiredSignals)
    {
        var outEdges = new List<(int to, int d)>[n];
        for (int i = 0; i < n; i++) outEdges[i] = new List<(int, int)>();
        foreach (var e in edges) outEdges[e[0]].Add((e[1], e[2]));
        var ans = new long[n];
        Array.Fill(ans, -1L);
        var received = new int[n];
        ans[0] = 0;
        var heap = new PriorityQueue<int, long>(); // node by arrival time
        foreach (var (to, d) in outEdges[0]) heap.Enqueue(to, d);
        while (heap.TryDequeue(out int v, out long t))
        {
            if (ans[v] != -1) continue;
            received[v]++;
            // Arrivals pop in time order, so the required-th arrival is the activation time.
            if (received[v] == requiredSignals[v])
            {
                ans[v] = t;
                foreach (var (to, d) in outEdges[v])
                    if (ans[to] == -1) heap.Enqueue(to, t + d);
            }
        }
        return ans;
    }
}
