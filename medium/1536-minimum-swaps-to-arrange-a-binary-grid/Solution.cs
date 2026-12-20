public class Solution
{
    public int MinSwaps(int[][] grid)
    {
        int n = grid.Length;
        // zeros[r] = number of trailing zeros of row r
        var zeros = new int[n];
        for (int r = 0; r < n; r++)
        {
            int z = 0;
            for (int c = n - 1; c >= 0 && grid[r][c] == 0; c--) z++;
            zeros[r] = z;
        }
        int swaps = 0;
        for (int i = 0; i < n; i++)
        {
            int need = n - 1 - i;
            int j = i;
            while (j < n && zeros[j] < need) j++;
            if (j == n) return -1;
            // Bubble row j up to position i with adjacent swaps.
            for (; j > i; j--)
            {
                (zeros[j], zeros[j - 1]) = (zeros[j - 1], zeros[j]);
                swaps++;
            }
        }
        return swaps;
    }
}
