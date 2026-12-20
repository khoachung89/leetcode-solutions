public class Solution
{
    public int ShortestPathLength(int[][] graph)
    {
        int n = graph.Length;
        int full = (1 << n) - 1;
        if (n == 1) return 0;
        // state = (current node, set of visited nodes as a bitmask); start from every node at once
        var seen = new bool[n, 1 << n];
        var queue = new Queue<(int node, int mask)>();
        for (int v = 0; v < n; v++)
        {
            seen[v, 1 << v] = true;
            queue.Enqueue((v, 1 << v));
        }
        int steps = 0;
        while (queue.Count > 0)
        {
            steps++;
            for (int k = queue.Count; k > 0; k--)
            {
                var (node, mask) = queue.Dequeue();
                foreach (int nxt in graph[node])
                {
                    int nmask = mask | (1 << nxt);
                    if (nmask == full) return steps;
                    if (!seen[nxt, nmask])
                    {
                        seen[nxt, nmask] = true;
                        queue.Enqueue((nxt, nmask));
                    }
                }
            }
        }
        return -1; // unreachable for a connected graph
    }
}
