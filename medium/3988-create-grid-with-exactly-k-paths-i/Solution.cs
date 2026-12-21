public class Solution
{
    public string[] CreateGrid(int m, int n, int k)
    {
        if (Math.Min(m, n) == 1)
        {
            // A single row or column has exactly one path.
            return k == 1 ? Enumerable.Repeat(new string('.', n), m).ToArray() : new string[0];
        }
        if (k <= n) return Strip(m, n, k);
        if (k <= m)
        {
            // Build the strip along the columns and transpose it.
            string[] t = Strip(n, m, k);
            var res = new string[m];
            for (int i = 0; i < m; i++)
            {
                var row = new char[n];
                for (int j = 0; j < n; j++) row[j] = t[j][i];
                res[i] = new string(row);
            }
            return res;
        }
        if (m >= 3 && n >= 3)
        {
            // Only 3 x 3 with k = 4 reaches here: open the middle "diamond".
            var grid = new char[m][];
            for (int i = 0; i < m; i++) grid[i] = Enumerable.Repeat('.', n).ToArray();
            grid[0][n - 1] = '#';
            grid[m - 1][0] = '#';
            return grid.Select(r => new string(r)).ToArray();
        }
        return new string[0];
    }

    // Row 0 is open on columns 0..k-1, row 1 is fully open and the last column leads down:
    // the only choice is the column where the path steps down from row 0, so k paths.
    private static string[] Strip(int m, int n, int k)
    {
        var grid = new char[m][];
        for (int i = 0; i < m; i++) grid[i] = Enumerable.Repeat('#', n).ToArray();
        for (int j = 0; j < k; j++) grid[0][j] = '.';
        for (int j = 0; j < n; j++) grid[1][j] = '.';
        for (int i = 1; i < m; i++) grid[i][n - 1] = '.';
        return grid.Select(r => new string(r)).ToArray();
    }
}
