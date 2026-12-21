public class Solution
{
    public int[][] SortMatrix(int[][] grid)
    {
        int n = grid.Length;
        for (int d = -(n - 1); d < n; d++) // d = col - row identifies a diagonal
        {
            int r0 = d >= 0 ? 0 : -d, c0 = d >= 0 ? d : 0;
            var cells = new List<int>();
            for (int i = r0, j = c0; i < n && j < n; i++, j++) cells.Add(grid[i][j]);
            // bottom-left half (and the main diagonal) descending, top-right half ascending
            if (d <= 0) cells.Sort((x, y) => y.CompareTo(x));
            else cells.Sort();
            int t = 0;
            for (int i = r0, j = c0; i < n && j < n; i++, j++) grid[i][j] = cells[t++];
        }
        return grid;
    }
}
