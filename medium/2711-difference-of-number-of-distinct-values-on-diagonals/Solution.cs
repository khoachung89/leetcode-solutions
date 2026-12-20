public class Solution
{
    public int[][] DifferenceOfDistinctValues(int[][] grid)
    {
        int m = grid.Length, n = grid[0].Length;
        var answer = new int[m][];
        for (int i = 0; i < m; i++) answer[i] = new int[n];
        // every diagonal starts on the top row or the left column
        var starts = new List<(int, int)>();
        for (int c = 0; c < n; c++) starts.Add((0, c));
        for (int r = 1; r < m; r++) starts.Add((r, 0));
        foreach (var (r0, c0) in starts)
        {
            var cells = new List<(int r, int c)>();
            for (int r = r0, c = c0; r < m && c < n; r++, c++) cells.Add((r, c));
            var seen = new HashSet<int>();
            foreach (var (r, c) in cells) // distinct values strictly above-left
            {
                answer[r][c] = seen.Count;
                seen.Add(grid[r][c]);
            }
            seen.Clear();
            for (int k = cells.Count - 1; k >= 0; k--) // strictly below-right
            {
                var (r, c) = cells[k];
                answer[r][c] = Math.Abs(answer[r][c] - seen.Count);
                seen.Add(grid[r][c]);
            }
        }
        return answer;
    }
}
