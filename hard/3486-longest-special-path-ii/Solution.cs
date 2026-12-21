public class Solution
{
    public int[] LongestSpecialPath(int[][] edges, int[] nums)
    {
        int n = nums.Length;
        var adj = new List<(int to, int w)>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<(int, int)>();
        foreach (var e in edges)
        {
            adj[e[0]].Add((e[1], e[2]));
            adj[e[1]].Add((e[0], e[2]));
        }
        var dist = new List<int>();            // dist[d]: distance from the root to the path node at depth d
        var last = new Dictionary<int, int>(); // value -> deepest depth where it occurs on the current path
        int bestLen = 0, bestNodes = 1;
        // frame: m1 >= m2 are the two largest "previous occurrence" depths on the path (-1 when none);
        // saved is the value of last[x] to restore when leaving (-1 = absent)
        var stack = new Stack<(int node, int parent, int dd, int m1, int m2, int saved, bool leaving)>();
        stack.Push((0, -1, 0, -1, -1, -1, false));
        while (stack.Count > 0)
        {
            var (node, parent, dd, m1, m2, saved, leaving) = stack.Pop();
            int x = nums[node];
            if (leaving)
            {
                dist.RemoveAt(dist.Count - 1);
                if (saved < 0) last.Remove(x);
                else last[x] = saved;
                continue;
            }
            int d = dist.Count;
            dist.Add(dd);
            int prev = last.TryGetValue(x, out int p) ? p : -1;
            if (prev > m1) { m2 = m1; m1 = prev; }
            else if (prev > m2) m2 = prev;
            int start = m2 + 1; // at most one repeated pair may stay inside the window
            int length = dd - dist[start], nodes = d - start + 1;
            if (length > bestLen || (length == bestLen && nodes < bestNodes))
            {
                bestLen = length;
                bestNodes = nodes;
            }
            stack.Push((node, parent, dd, m1, m2, prev, true));
            last[x] = d;
            foreach (var (nxt, w) in adj[node])
            {
                if (nxt != parent) stack.Push((nxt, node, dd + w, m1, m2, -1, false));
            }
        }
        return new[] { bestLen, bestNodes };
    }
}
