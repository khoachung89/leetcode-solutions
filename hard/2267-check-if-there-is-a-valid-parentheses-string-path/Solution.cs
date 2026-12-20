public class Solution
{
    public bool HasValidPath(char[][] grid)
    {
        int m = grid.Length, n = grid[0].Length;
        int steps = m + n - 1;
        if (steps % 2 == 1 || grid[0][0] == ')' || grid[m - 1][n - 1] == '(') return false;
        // reach[i, j, b]: some path from (0, 0) to (i, j) never dips below zero
        // and ends with open-minus-close balance b.
        int limit = steps / 2 + 1; // a balance above half the path can never close
        var reach = new bool[m, n, limit + 1];
        reach[0, 0, 1] = true;
        for (int i = 0; i < m; i++)
        {
            for (int j = 0; j < n; j++)
            {
                if (i == 0 && j == 0) continue;
                int delta = grid[i][j] == '(' ? 1 : -1;
                for (int b = 0; b <= limit; b++)
                {
                    if ((i > 0 && reach[i - 1, j, b]) || (j > 0 && reach[i, j - 1, b]))
                    {
                        int nb = b + delta;
                        if (nb >= 0 && nb <= limit) reach[i, j, nb] = true;
                    }
                }
            }
        }
        return reach[m - 1, n - 1, 0];
    }
}
