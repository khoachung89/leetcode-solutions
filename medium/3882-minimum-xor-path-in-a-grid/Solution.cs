public class Solution
{
    public int MinCost(int[][] grid)
    {
        const int LIMIT = 1024; // values are below 2^10, so every XOR along a path is too
        int m = grid.Length, n = grid[0].Length;
        // reach[j][x]: some path to cell (current row, j) has XOR x
        var reach = new bool[n][];
        for (int j = 0; j < n; j++) reach[j] = new bool[LIMIT];
        for (int i = 0; i < m; i++)
        {
            for (int j = 0; j < n; j++)
            {
                int v = grid[i][j];
                var cur = new bool[LIMIT];
                if (i == 0 && j == 0) cur[v] = true;
                if (i > 0) Spread(reach[j], cur, v);      // the cell above
                if (j > 0) Spread(reach[j - 1], cur, v);  // the cell to the left
                reach[j] = cur;
            }
        }
        return Array.IndexOf(reach[n - 1], true);
    }

    private static void Spread(bool[] src, bool[] dst, int v)
    {
        for (int x = 0; x < src.Length; x++)
            if (src[x]) dst[x ^ v] = true;
    }
}
