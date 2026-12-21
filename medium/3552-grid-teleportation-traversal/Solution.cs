public class Solution
{
    public int MinMoves(string[] matrix)
    {
        int m = matrix.Length, n = matrix[0].Length;
        var portals = new List<int>[26]; // letter -> list of cell ids
        for (int r = 0; r < m; r++)
            for (int c = 0; c < n; c++)
            {
                char ch = matrix[r][c];
                if (ch >= 'A' && ch <= 'Z')
                {
                    portals[ch - 'A'] ??= new List<int>();
                    portals[ch - 'A'].Add(r * n + c);
                }
            }
        var dist = new int[m * n];
        Array.Fill(dist, int.MaxValue);
        dist[0] = 0;
        var deque = new LinkedList<int>();
        deque.AddLast(0);
        var used = new bool[26];
        int[] dr = { 1, -1, 0, 0 }, dc = { 0, 0, 1, -1 };
        while (deque.Count > 0)
        {
            int id = deque.First!.Value;
            deque.RemoveFirst();
            int r = id / n, c = id % n, d = dist[id];
            if (r == m - 1 && c == n - 1) return d;
            char ch = matrix[r][c];
            // Teleport for free: same distance, so these cells go to the front.
            if (ch >= 'A' && ch <= 'Z' && !used[ch - 'A'])
            {
                used[ch - 'A'] = true;
                foreach (int p in portals[ch - 'A'])
                {
                    if (dist[p] > d)
                    {
                        dist[p] = d;
                        deque.AddFirst(p);
                    }
                }
            }
            for (int t = 0; t < 4; t++)
            {
                int nr = r + dr[t], nc = c + dc[t];
                if (nr < 0 || nr >= m || nc < 0 || nc >= n || matrix[nr][nc] == '#') continue;
                int nid = nr * n + nc;
                if (dist[nid] > d + 1)
                {
                    dist[nid] = d + 1;
                    deque.AddLast(nid);
                }
            }
        }
        return -1;
    }
}
