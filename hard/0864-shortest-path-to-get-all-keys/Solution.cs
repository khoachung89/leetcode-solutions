public class Solution
{
    public int ShortestPathAllKeys(string[] grid)
    {
        int m = grid.Length, n = grid[0].Length;
        int allKeys = 0, sr = 0, sc = 0;
        for (int r = 0; r < m; r++)
        {
            for (int c = 0; c < n; c++)
            {
                char ch = grid[r][c];
                if (ch == '@') { sr = r; sc = c; }
                else if (ch >= 'a' && ch <= 'f') allKeys |= 1 << (ch - 'a');
            }
        }
        // A state is (row, col, keys held); the same cell with other keys is a different state.
        int states = allKeys + 1;
        var seen = new bool[m * n * states];
        seen[(sr * n + sc) * states] = true;
        var queue = new Queue<(int r, int c, int keys)>();
        queue.Enqueue((sr, sc, 0));
        int[] dr = { 1, -1, 0, 0 }, dc = { 0, 0, 1, -1 };
        for (int steps = 0; queue.Count > 0; steps++)
        {
            for (int size = queue.Count; size > 0; size--)
            {
                var (r, c, keys) = queue.Dequeue();
                if (keys == allKeys) return steps;
                for (int d = 0; d < 4; d++)
                {
                    int nr = r + dr[d], nc = c + dc[d];
                    if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
                    char ch = grid[nr][nc];
                    if (ch == '#') continue;
                    if (ch >= 'A' && ch <= 'F' && ((keys >> (ch - 'A')) & 1) == 0) continue; // locked
                    int nkeys = ch >= 'a' && ch <= 'f' ? keys | (1 << (ch - 'a')) : keys;
                    int id = (nr * n + nc) * states + nkeys;
                    if (!seen[id])
                    {
                        seen[id] = true;
                        queue.Enqueue((nr, nc, nkeys));
                    }
                }
            }
        }
        return -1;
    }
}
