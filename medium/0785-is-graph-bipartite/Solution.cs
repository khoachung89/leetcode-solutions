public class Solution
{
    public bool IsBipartite(int[][] graph)
    {
        // Two-colour each component with BFS; an edge between same-coloured
        // nodes means an odd cycle, so no bipartition exists.
        int n = graph.Length;
        var color = new int[n];
        Array.Fill(color, -1);
        for (int s = 0; s < n; s++)
        {
            if (color[s] != -1) continue;
            color[s] = 0;
            var queue = new Queue<int>();
            queue.Enqueue(s);
            while (queue.Count > 0)
            {
                int u = queue.Dequeue();
                foreach (int v in graph[u])
                {
                    if (color[v] == -1)
                    {
                        color[v] = color[u] ^ 1;
                        queue.Enqueue(v);
                    }
                    else if (color[v] == color[u])
                    {
                        return false;
                    }
                }
            }
        }
        return true;
    }
}
