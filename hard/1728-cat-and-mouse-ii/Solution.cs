public class Solution
{
    private const int MouseWin = 1, CatWin = 2;

    public bool CanMouseWin(string[] grid, int catJump, int mouseJump)
    {
        int rows = grid.Length, cols = grid[0].Length, total = rows * cols;
        int mouse = 0, cat = 0, food = 0;
        var openCells = new List<int>();
        for (int r = 0; r < rows; r++)
        {
            for (int c = 0; c < cols; c++)
            {
                char ch = grid[r][c];
                if (ch == 'M') mouse = r * cols + c;
                else if (ch == 'C') cat = r * cols + c;
                else if (ch == 'F') food = r * cols + c;
                if (ch != '#') openCells.Add(r * cols + c);
            }
        }

        var mouseMoves = new List<int>[total];
        var catMoves = new List<int>[total];
        foreach (int p in openCells)
        {
            mouseMoves[p] = MovesFrom(grid, p, mouseJump);
            catMoves[p] = MovesFrom(grid, p, catJump);
        }

        // state index: (m * total + c) * 2 + t, t = 0 mouse to move, t = 1 cat to move
        int Id(int m, int c, int t) => (m * total + c) * 2 + t;
        var result = new byte[total * total * 2];
        var degree = new int[total * total * 2];
        foreach (int m in openCells)
        {
            foreach (int c in openCells)
            {
                degree[Id(m, c, 0)] = mouseMoves[m].Count;
                degree[Id(m, c, 1)] = catMoves[c].Count;
            }
        }

        var queue = new Queue<int>();
        foreach (int m in openCells)
        {
            foreach (int c in openCells)
            {
                byte winner;
                if (m == c || c == food) winner = CatWin;
                else if (m == food) winner = MouseWin;
                else continue;
                for (int t = 0; t < 2; t++)
                {
                    result[Id(m, c, t)] = winner;
                    queue.Enqueue(Id(m, c, t));
                }
            }
        }

        while (queue.Count > 0)
        {
            int s = queue.Dequeue();
            int t = s & 1, mc = s >> 1;
            int m = mc / total, c = mc % total;
            byte win = result[s];
            if (t == 0)
            {
                // previous move was the cat's, from a cell pc that can reach c
                foreach (int pc in catMoves[c])
                {
                    int ps = Id(m, pc, 1);
                    if (result[ps] != 0) continue;
                    if (win == CatWin)
                    {
                        result[ps] = CatWin;
                        queue.Enqueue(ps);
                    }
                    else if (--degree[ps] == 0)
                    {
                        result[ps] = MouseWin;
                        queue.Enqueue(ps);
                    }
                }
            }
            else
            {
                foreach (int pm in mouseMoves[m])
                {
                    int ps = Id(pm, c, 0);
                    if (result[ps] != 0) continue;
                    if (win == MouseWin)
                    {
                        result[ps] = MouseWin;
                        queue.Enqueue(ps);
                    }
                    else if (--degree[ps] == 0)
                    {
                        result[ps] = CatWin;
                        queue.Enqueue(ps);
                    }
                }
            }
        }

        return result[Id(mouse, cat, 0)] == MouseWin;
    }

    private static List<int> MovesFrom(string[] grid, int pos, int jump)
    {
        int rows = grid.Length, cols = grid[0].Length;
        int r = pos / cols, c = pos % cols;
        var output = new List<int> { pos }; // staying put is allowed
        int[] dr = { 1, -1, 0, 0 };
        int[] dc = { 0, 0, 1, -1 };
        for (int d = 0; d < 4; d++)
        {
            for (int step = 1; step <= jump; step++)
            {
                int nr = r + dr[d] * step, nc = c + dc[d] * step;
                if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || grid[nr][nc] == '#') break;
                output.Add(nr * cols + nc);
            }
        }
        return output;
    }
}
