public class Solution
{
    public bool IsPossibleToCutPath(int[][] grid)
    {
        int m = grid.Length, n = grid[0].Length;
        bool[,] fwd = new bool[m, n];
        bool[,] bwd = new bool[m, n];
        for (int i = 0; i < m; i++)
        {
            for (int j = 0; j < n; j++)
            {
                if (grid[i][j] != 1) continue;
                if (i == 0 && j == 0) fwd[i, j] = true;
                else fwd[i, j] = (i > 0 && fwd[i - 1, j]) || (j > 0 && fwd[i, j - 1]);
            }
        }
        for (int i = m - 1; i >= 0; i--)
        {
            for (int j = n - 1; j >= 0; j--)
            {
                if (grid[i][j] != 1) continue;
                if (i == m - 1 && j == n - 1) bwd[i, j] = true;
                else bwd[i, j] = (i + 1 < m && bwd[i + 1, j]) || (j + 1 < n && bwd[i, j + 1]);
            }
        }
        if (!fwd[m - 1, n - 1]) return true;
        int[] onPath = new int[m + n - 1];
        for (int i = 0; i < m; i++)
        {
            for (int j = 0; j < n; j++)
            {
                if (fwd[i, j] && bwd[i, j]) onPath[i + j]++;
            }
        }
        for (int d = 1; d < m + n - 2; d++)
        {
            if (onPath[d] == 1) return true;
        }
        return false;
    }
}
