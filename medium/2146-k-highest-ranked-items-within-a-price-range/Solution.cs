public class Solution
{
    public IList<IList<int>> HighestRankedKItems(int[][] grid, int[] pricing, int[] start, int k)
    {
        int rows = grid.Length, cols = grid[0].Length;
        int low = pricing[0], high = pricing[1];
        var seen = new bool[rows, cols];
        seen[start[0], start[1]] = true;
        var level = new List<(int r, int c)> { (start[0], start[1]) };
        var result = new List<IList<int>>();
        int[] dr = { 1, -1, 0, 0 }, dc = { 0, 0, 1, -1 };
        // BFS one distance at a time: the whole level ties on distance, so it
        // only has to be sorted by (price, row, column).
        while (level.Count > 0 && result.Count < k)
        {
            var items = level
                .Where(p => grid[p.r][p.c] != 1 && grid[p.r][p.c] >= low && grid[p.r][p.c] <= high)
                .OrderBy(p => grid[p.r][p.c]).ThenBy(p => p.r).ThenBy(p => p.c)
                .ToList();
            foreach (var (r, c) in items)
            {
                if (result.Count == k) break;
                result.Add(new List<int> { r, c });
            }
            var next = new List<(int r, int c)>();
            foreach (var (r, c) in level)
            {
                for (int d = 0; d < 4; d++)
                {
                    int nr = r + dr[d], nc = c + dc[d];
                    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && !seen[nr, nc] && grid[nr][nc] != 0)
                    {
                        seen[nr, nc] = true;
                        next.Add((nr, nc));
                    }
                }
            }
            level = next;
        }
        return result;
    }
}
