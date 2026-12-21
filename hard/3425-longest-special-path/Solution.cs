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
        var last = new int[nums.Max() + 1]; // value -> depth of latest occurrence on the path
        Array.Fill(last, -1);
        var dist = new int[n]; // dist[d]: distance from the root to the path node at depth d
        int bestLen = 0, bestNodes = 1;

        // Frames: node, parent, depth, window top, saved last depth, next edge index.
        var stack = new List<int[]> { new[] { 0, -1, 0, 0, last[nums[0]], 0 } };
        last[nums[0]] = 0;
        while (stack.Count > 0)
        {
            var frame = stack[stack.Count - 1];
            int node = frame[0], parent = frame[1], depth = frame[2], top = frame[3];
            if (frame[5] < adj[node].Count)
            {
                var (child, w) = adj[node][frame[5]++];
                if (child == parent) continue;
                int d = depth + 1;
                dist[d] = dist[depth] + w;
                int prev = last[nums[child]];
                int childTop = Math.Max(top, prev + 1); // the window may not contain the value twice
                last[nums[child]] = d;
                int length = dist[d] - dist[childTop], nodes = d - childTop + 1;
                if (length > bestLen || (length == bestLen && nodes < bestNodes))
                {
                    bestLen = length;
                    bestNodes = nodes;
                }
                stack.Add(new[] { child, node, d, childTop, prev, 0 });
            }
            else
            {
                last[nums[node]] = frame[4]; // restore the previous occurrence
                stack.RemoveAt(stack.Count - 1);
            }
        }
        return new[] { bestLen, bestNodes };
    }
}
