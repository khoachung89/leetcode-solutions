public class Solution
{
    public bool PossibleBipartition(int n, int[][] dislikes)
    {
        var adj = new List<int>[n + 1];
        for (int i = 0; i <= n; i++) adj[i] = new List<int>();
        foreach (var e in dislikes)
        {
            adj[e[0]].Add(e[1]);
            adj[e[1]].Add(e[0]);
        }
        var color = new int[n + 1]; // 0 = not placed yet, 1 / -1 = the two groups
        for (int start = 1; start <= n; start++)
        {
            if (color[start] != 0) continue;
            color[start] = 1;
            var queue = new Queue<int>();
            queue.Enqueue(start);
            while (queue.Count > 0)
            {
                int u = queue.Dequeue();
                foreach (int v in adj[u])
                {
                    if (color[v] == color[u]) return false; // two people who dislike each other in one group
                    if (color[v] == 0)
                    {
                        color[v] = -color[u];
                        queue.Enqueue(v);
                    }
                }
            }
        }
        return true;
    }
}
