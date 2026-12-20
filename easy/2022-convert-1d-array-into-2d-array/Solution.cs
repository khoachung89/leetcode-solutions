public class Solution
{
    public int[][] Construct2DArray(int[] original, int m, int n)
    {
        if (m * n != original.Length) return new int[0][];
        var grid = new int[m][];
        for (int r = 0; r < m; r++)
        {
            grid[r] = new int[n];
            Array.Copy(original, r * n, grid[r], 0, n);
        }
        return grid;
    }
}
