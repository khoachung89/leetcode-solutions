public class Solution
{
    public int[] ShortestDistanceAfterQueries(int n, int[][] queries)
    {
        var adj = new List<int>[n];
        for (int i = 0; i < n; i++)
        {
            adj[i] = new List<int>();
            if (i + 1 < n) adj[i].Add(i + 1);
        }
        var answer = new int[queries.Length];
        for (int q = 0; q < queries.Length; q++)
        {
            adj[queries[q][0]].Add(queries[q][1]);
            var dist = new int[n];
            Array.Fill(dist, -1);
            dist[0] = 0;
            var queue = new Queue<int>();
            queue.Enqueue(0);
            while (queue.Count > 0)
            {
                int x = queue.Dequeue();
                if (x == n - 1) break;
                foreach (int y in adj[x])
                {
                    if (dist[y] < 0)
                    {
                        dist[y] = dist[x] + 1;
                        queue.Enqueue(y);
                    }
                }
            }
            answer[q] = dist[n - 1];
        }
        return answer;
    }
}
