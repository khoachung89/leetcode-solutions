public class Solution
{
    public int MinMoves(string[] classroom, int energy)
    {
        int m = classroom.Length, n = classroom[0].Length;
        var litterId = new int[m * n];
        Array.Fill(litterId, -1);
        int count = 0, start = 0;
        for (int r = 0; r < m; r++)
            for (int c = 0; c < n; c++)
            {
                char ch = classroom[r][c];
                if (ch == 'L') litterId[r * n + c] = count++;
                else if (ch == 'S') start = r * n + c;
            }
        int full = (1 << count) - 1;
        if (full == 0) return 0;
        int size = 1 << count;
        // best[cell * size + mask] = most energy seen in that state so far
        var best = new short[m * n * size];
        Array.Fill(best, (short)-1);
        best[start * size] = (short)energy;
        var queue = new Queue<(int cell, int mask, int e)>();
        queue.Enqueue((start, 0, energy));
        int[] dr = { 1, -1, 0, 0 }, dc = { 0, 0, 1, -1 };
        int steps = 0;
        while (queue.Count > 0)
        {
            steps++;
            for (int q = queue.Count; q > 0; q--)
            {
                var (cell, mask, e) = queue.Dequeue();
                if (e == 0) continue; // out of energy away from a reset cell
                int r = cell / n, c = cell % n;
                for (int d = 0; d < 4; d++)
                {
                    int nr = r + dr[d], nc = c + dc[d];
                    if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
                    char ch = classroom[nr][nc];
                    if (ch == 'X') continue;
                    int ncell = nr * n + nc;
                    int ne = ch == 'R' ? energy : e - 1;
                    int nmask = mask;
                    if (ch == 'L')
                    {
                        nmask |= 1 << litterId[ncell];
                        if (nmask == full) return steps;
                    }
                    int key = ncell * size + nmask;
                    if (ne > best[key])
                    {
                        best[key] = (short)ne;
                        queue.Enqueue((ncell, nmask, ne));
                    }
                }
            }
        }
        return -1;
    }
}
