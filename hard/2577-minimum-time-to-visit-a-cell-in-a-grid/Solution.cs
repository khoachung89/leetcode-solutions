public class Solution
{
    public int MinimumTime(int[][] grid)
    {
        // Stuck at the start: no neighbour can be entered at time 1.
        if (grid[0][1] > 1 && grid[1][0] > 1) return -1;
        int rows = grid.Length, cols = grid[0].Length;
        var dist = new int[rows, cols];
        for (int r = 0; r < rows; r++)
            for (int c = 0; c < cols; c++) dist[r, c] = int.MaxValue;
        dist[0, 0] = 0;
        var heap = new PriorityQueue<(int r, int c), int>();
        heap.Enqueue((0, 0), 0);
        int[] dr = { 1, -1, 0, 0 };
        int[] dc = { 0, 0, 1, -1 };
        while (heap.TryDequeue(out var cell, out int t))
        {
            if (t > dist[cell.r, cell.c]) continue;
            if (cell.r == rows - 1 && cell.c == cols - 1) return t;
            for (int k = 0; k < 4; k++)
            {
                int nr = cell.r + dr[k], nc = cell.c + dc[k];
                if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
                int nt = t + 1;
                int need = grid[nr][nc];
                // bounce back and forth; arrival keeps the parity of t + 1
                if (nt < need) nt = need + ((need - nt) & 1);
                if (nt < dist[nr, nc])
                {
                    dist[nr, nc] = nt;
                    heap.Enqueue((nr, nc), nt);
                }
            }
        }
        return -1;
    }
}
