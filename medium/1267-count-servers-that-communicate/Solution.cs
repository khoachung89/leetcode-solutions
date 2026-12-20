public class Solution
{
    public int CountServers(int[][] grid)
    {
        int m = grid.Length, n = grid[0].Length;
        var rows = new int[m];
        var cols = new int[n];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < n; j++)
                if (grid[i][j] == 1) { rows[i]++; cols[j]++; }
        // A server communicates if it shares its row or its column with another one.
        int count = 0;
        for (int i = 0; i < m; i++)
            for (int j = 0; j < n; j++)
                if (grid[i][j] == 1 && (rows[i] > 1 || cols[j] > 1)) count++;
        return count;
    }
}
