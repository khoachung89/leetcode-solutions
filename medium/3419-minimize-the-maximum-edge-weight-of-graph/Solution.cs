public class Solution
{
    public int MinMaxWeight(int n, int[][] edges, int threshold)
    {
        // Reverse every edge: node 0 must reach every node in the reversed graph.
        var rev = new List<(int to, int w)>[n];
        for (int i = 0; i < n; i++) rev[i] = new List<(int, int)>();
        foreach (var e in edges) rev[e[1]].Add((e[0], e[2]));

        bool ReachesAll(int limit)
        {
            var seen = new bool[n];
            seen[0] = true;
            int count = 1;
            var queue = new Queue<int>();
            queue.Enqueue(0);
            while (queue.Count > 0)
            {
                int u = queue.Dequeue();
                foreach (var (v, w) in rev[u])
                {
                    if (w <= limit && !seen[v])
                    {
                        seen[v] = true;
                        count++;
                        queue.Enqueue(v);
                    }
                }
            }
            return count == n;
        }

        var weights = edges.Select(e => e[2]).Distinct().OrderBy(w => w).ToArray();
        int lo = 0, hi = weights.Length - 1, ans = -1;
        while (lo <= hi)
        {
            int mid = (lo + hi) / 2;
            if (ReachesAll(weights[mid]))
            {
                ans = weights[mid];
                hi = mid - 1;
            }
            else
            {
                lo = mid + 1;
            }
        }
        return ans;
    }
}
