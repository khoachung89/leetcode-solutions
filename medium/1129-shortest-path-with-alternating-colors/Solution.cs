public class Solution
{
    public int[] ShortestAlternatingPaths(int n, int[][] redEdges, int[][] blueEdges)
    {
        // adj[c][u] = nodes reachable from u by an edge of color c (0 red, 1 blue).
        var adj = new List<int>[2][];
        for (int c = 0; c < 2; c++)
        {
            adj[c] = new List<int>[n];
            for (int i = 0; i < n; i++) adj[c][i] = new List<int>();
        }
        foreach (var e in redEdges) adj[0][e[0]].Add(e[1]);
        foreach (var e in blueEdges) adj[1][e[0]].Add(e[1]);
        // State (node, color of the edge used to arrive); node 0 starts with both colors.
        var seen = new bool[2, n];
        seen[0, 0] = seen[1, 0] = true;
        var answer = new int[n];
        Array.Fill(answer, -1);
        answer[0] = 0;
        var queue = new Queue<(int node, int last, int d)>();
        queue.Enqueue((0, 0, 0));
        queue.Enqueue((0, 1, 0));
        while (queue.Count > 0)
        {
            var (u, last, d) = queue.Dequeue();
            int nxt = 1 - last; // the next edge must have the other color
            foreach (int v in adj[nxt][u])
            {
                if (seen[nxt, v]) continue;
                seen[nxt, v] = true;
                if (answer[v] == -1) answer[v] = d + 1; // BFS: the first arrival is the shortest
                queue.Enqueue((v, nxt, d + 1));
            }
        }
        return answer;
    }
}
