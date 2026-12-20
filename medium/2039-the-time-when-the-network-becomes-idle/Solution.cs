public class Solution
{
    public int NetworkBecomesIdle(int[][] edges, int[] patience)
    {
        int n = patience.Length;
        var graph = new List<int>[n];
        for (int i = 0; i < n; i++) graph[i] = new List<int>();
        foreach (var e in edges)
        {
            graph[e[0]].Add(e[1]);
            graph[e[1]].Add(e[0]);
        }
        // BFS from the master server gives the shortest distance to every node.
        var dist = new int[n];
        Array.Fill(dist, -1);
        dist[0] = 0;
        var queue = new Queue<int>();
        queue.Enqueue(0);
        while (queue.Count > 0)
        {
            int u = queue.Dequeue();
            foreach (int v in graph[u])
            {
                if (dist[v] == -1)
                {
                    dist[v] = dist[u] + 1;
                    queue.Enqueue(v);
                }
            }
        }
        int latest = 0;
        for (int i = 1; i < n; i++)
        {
            int rtt = 2 * dist[i];
            int lastSend = (rtt - 1) / patience[i] * patience[i]; // last resend before the first reply
            latest = Math.Max(latest, lastSend + rtt);
        }
        return latest + 1;
    }
}
