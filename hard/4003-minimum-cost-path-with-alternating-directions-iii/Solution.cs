public class Solution
{
    public long MinCost(int m, int n, int[][] penalty)
    {
        // Dijkstra over states (cell, parity of the next action).
        // p = 1: next action is odd-numbered (right/down are free of penalty);
        // p = 0: next action is even-numbered (left/up are free of penalty).
        int total = m * n * 2;
        var dist = new long[total];
        Array.Fill(dist, long.MaxValue);
        var pq = new PriorityQueue<int, long>();
        dist[1] = 1;
        pq.Enqueue(1, 1);
        int[] di = { 0, 1, 0, -1 };
        int[] dj = { 1, 0, -1, 0 };
        bool[] fwd = { true, true, false, false };
        while (pq.TryDequeue(out int s, out long d))
        {
            if (d > dist[s]) continue;
            int cell = s >> 1, p = s & 1;
            int i = cell / n, j = cell % n;
            if (i == m - 1 && j == n - 1) return d;
            long pen = penalty[i][j];
            int q = 1 - p;
            // Wait in place: pay the penalty, parity flips.
            int t = (cell << 1) | q;
            long nd = d + pen;
            if (nd < dist[t])
            {
                dist[t] = nd;
                pq.Enqueue(t, nd);
            }
            for (int k = 0; k < 4; k++)
            {
                int ni = i + di[k], nj = j + dj[k];
                if (ni < 0 || ni >= m || nj < 0 || nj >= n) continue;
                long cost = (long)(ni + 1) * (nj + 1);
                if (fwd[k] != (p == 1)) cost += pen;
                t = ((ni * n + nj) << 1) | q;
                nd = d + cost;
                if (nd < dist[t])
                {
                    dist[t] = nd;
                    pq.Enqueue(t, nd);
                }
            }
        }
        return -1;
    }
}
