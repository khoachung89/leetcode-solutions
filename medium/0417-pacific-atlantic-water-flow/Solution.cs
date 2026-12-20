public class Solution
{
    public IList<IList<int>> PacificAtlantic(int[][] heights)
    {
        int m = heights.Length, n = heights[0].Length;
        int[] dr = { 1, -1, 0, 0 }, dc = { 0, 0, 1, -1 };

        // Cells from which water can flow down to the starting cells.
        bool[,] Climb(IEnumerable<(int r, int c)> starts)
        {
            var seen = new bool[m, n];
            var stack = new Stack<(int r, int c)>();
            foreach (var (r, c) in starts)
            {
                if (seen[r, c]) continue;
                seen[r, c] = true;
                stack.Push((r, c));
            }
            while (stack.Count > 0)
            {
                var (r, c) = stack.Pop();
                for (int d = 0; d < 4; d++)
                {
                    int nr = r + dr[d], nc = c + dc[d];
                    if (nr >= 0 && nr < m && nc >= 0 && nc < n && !seen[nr, nc] && heights[nr][nc] >= heights[r][c])
                    {
                        seen[nr, nc] = true;
                        stack.Push((nr, nc));
                    }
                }
            }
            return seen;
        }

        var pacific = Climb(Enumerable.Range(0, n).Select(c => (0, c)).Concat(Enumerable.Range(0, m).Select(r => (r, 0))));
        var atlantic = Climb(Enumerable.Range(0, n).Select(c => (m - 1, c)).Concat(Enumerable.Range(0, m).Select(r => (r, n - 1))));
        var result = new List<IList<int>>();
        for (int r = 0; r < m; r++)
            for (int c = 0; c < n; c++)
                if (pacific[r, c] && atlantic[r, c]) result.Add(new List<int> { r, c });
        return result;
    }
}
