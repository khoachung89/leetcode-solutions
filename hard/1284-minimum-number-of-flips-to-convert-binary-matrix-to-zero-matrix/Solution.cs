public class Solution
{
    public int MinFlips(int[][] mat)
    {
        int m = mat.Length, n = mat[0].Length;
        // Encode the matrix as a bitmask: cell (r, c) is bit r * n + c.
        int start = 0;
        for (int r = 0; r < m; r++)
            for (int c = 0; c < n; c++)
                if (mat[r][c] == 1) start |= 1 << (r * n + c);

        // Flipping cell (r, c) XORs the state with a fixed mask: the cell and its neighbours.
        var masks = new List<int>();
        int[][] dirs = { new[] { 0, 0 }, new[] { 1, 0 }, new[] { -1, 0 }, new[] { 0, 1 }, new[] { 0, -1 } };
        for (int r = 0; r < m; r++)
        {
            for (int c = 0; c < n; c++)
            {
                int mask = 0;
                foreach (var d in dirs)
                {
                    int rr = r + d[0], cc = c + d[1];
                    if (rr >= 0 && rr < m && cc >= 0 && cc < n) mask |= 1 << (rr * n + cc);
                }
                masks.Add(mask);
            }
        }

        // BFS over the 2^(m*n) states; the first time we reach 0 is the fewest flips.
        var dist = new int[1 << (m * n)];
        Array.Fill(dist, -1);
        dist[start] = 0;
        var queue = new Queue<int>();
        queue.Enqueue(start);
        while (queue.Count > 0)
        {
            int state = queue.Dequeue();
            if (state == 0) return dist[state];
            foreach (int mask in masks)
            {
                int nxt = state ^ mask;
                if (dist[nxt] == -1)
                {
                    dist[nxt] = dist[state] + 1;
                    queue.Enqueue(nxt);
                }
            }
        }
        return -1;
    }
}
