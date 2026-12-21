public class Solution
{
    public int[] LastVisitedCell(char[][] grid)
    {
        int m = grid.Length, n = grid[0].Length;
        var seen = new bool[m, n];
        int r = 0, c = 0;
        seen[0, 0] = true;
        while (true)
        {
            int nr = r, nc = c;
            switch (grid[r][c])
            {
                case 'L': nc--; break;
                case 'R': nc++; break;
                case 'U': nr--; break;
                default: nr++; break; // 'D'
            }
            if (nr < 0 || nr >= m || nc < 0 || nc >= n || seen[nr, nc]) return new[] { r, c };
            seen[nr, nc] = true;
            r = nr;
            c = nc;
        }
    }
}
