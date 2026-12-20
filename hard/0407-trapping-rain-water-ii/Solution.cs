public class Solution
{
    public int TrapRainWater(int[][] heightMap)
    {
        int m = heightMap.Length, n = heightMap[0].Length;
        if (m < 3 || n < 3) return 0;
        var seen = new bool[m, n];
        var heap = new PriorityQueue<(int r, int c, int level), int>();
        for (int r = 0; r < m; r++)
            for (int c = 0; c < n; c++)
                if (r == 0 || r == m - 1 || c == 0 || c == n - 1)
                {
                    heap.Enqueue((r, c, heightMap[r][c]), heightMap[r][c]);
                    seen[r, c] = true;
                }
        int[] dr = { 1, -1, 0, 0 }, dc = { 0, 0, 1, -1 };
        int water = 0;
        while (heap.Count > 0)
        {
            var (r, c, level) = heap.Dequeue(); // lowest point of the current wall
            for (int d = 0; d < 4; d++)
            {
                int nr = r + dr[d], nc = c + dc[d];
                if (nr < 0 || nr >= m || nc < 0 || nc >= n || seen[nr, nc]) continue;
                seen[nr, nc] = true;
                int h = heightMap[nr][nc];
                if (level > h) water += level - h;
                int next = Math.Max(level, h);
                heap.Enqueue((nr, nc, next), next);
            }
        }
        return water;
    }
}
