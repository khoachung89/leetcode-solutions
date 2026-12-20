public class Solution
{
    public int[][] HighestPeak(int[][] isWater)
    {
        int m = isWater.Length, n = isWater[0].Length;
        var height = new int[m][];
        var q = new Queue<(int r, int c)>();
        for (int r = 0; r < m; r++)
        {
            height[r] = new int[n];
            for (int c = 0; c < n; c++)
            {
                if (isWater[r][c] == 1) { height[r][c] = 0; q.Enqueue((r, c)); }
                else height[r][c] = -1;
            }
        }
        int[] dr = { 1, -1, 0, 0 }, dc = { 0, 0, 1, -1 };
        while (q.Count > 0)
        {
            var (r, c) = q.Dequeue();
            for (int d = 0; d < 4; d++)
            {
                int nr = r + dr[d], nc = c + dc[d];
                if (nr >= 0 && nr < m && nc >= 0 && nc < n && height[nr][nc] == -1)
                {
                    height[nr][nc] = height[r][c] + 1;
                    q.Enqueue((nr, nc));
                }
            }
        }
        return height;
    }
}
