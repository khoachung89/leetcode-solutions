public class Solution
{
    public int MinimumEffortPath(int[][] heights)
    {
        int rows = heights.Length, cols = heights[0].Length;
        var best = new int[rows, cols]; // smallest max-step to reach each cell
        for (int r = 0; r < rows; r++)
            for (int c = 0; c < cols; c++) best[r, c] = int.MaxValue;
        best[0, 0] = 0;
        var heap = new PriorityQueue<(int r, int c, int effort), int>();
        heap.Enqueue((0, 0, 0), 0);
        int[] dr = { 1, -1, 0, 0 }, dc = { 0, 0, 1, -1 };
        while (heap.Count > 0)
        {
            var (r, c, effort) = heap.Dequeue();
            if (r == rows - 1 && c == cols - 1) return effort; // first pop of the target is final
            if (effort > best[r, c]) continue;                 // stale entry
            for (int d = 0; d < 4; d++)
            {
                int nr = r + dr[d], nc = c + dc[d];
                if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
                int cand = Math.Max(effort, Math.Abs(heights[nr][nc] - heights[r][c]));
                if (cand < best[nr, nc])
                {
                    best[nr, nc] = cand;
                    heap.Enqueue((nr, nc, cand), cand);
                }
            }
        }
        return 0;
    }
}
