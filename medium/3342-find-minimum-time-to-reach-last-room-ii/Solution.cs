public class Solution
{
    public int MinTimeToReach(int[][] moveTime)
    {
        int n = moveTime.Length, m = moveTime[0].Length;
        var dist = new long[n, m];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) dist[i, j] = long.MaxValue;
        dist[0, 0] = 0;
        var heap = new PriorityQueue<(int i, int j), long>();
        heap.Enqueue((0, 0), 0);
        int[] di = { 1, -1, 0, 0 }, dj = { 0, 0, 1, -1 };
        while (heap.TryDequeue(out var cell, out long d))
        {
            var (i, j) = cell;
            if (d > dist[i, j]) continue;
            if (i == n - 1 && j == m - 1) return (int)d;
            long cost = (i + j) % 2 + 1; // moves alternate 1, 2, 1, ... and so does the parity of i + j
            for (int k = 0; k < 4; k++)
            {
                int ni = i + di[k], nj = j + dj[k];
                if (ni < 0 || ni >= n || nj < 0 || nj >= m) continue;
                long nd = Math.Max(d, moveTime[ni][nj]) + cost;
                if (nd < dist[ni, nj])
                {
                    dist[ni, nj] = nd;
                    heap.Enqueue((ni, nj), nd);
                }
            }
        }
        return -1;
    }
}
