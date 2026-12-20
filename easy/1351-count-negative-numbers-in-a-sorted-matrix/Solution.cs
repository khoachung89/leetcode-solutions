public class Solution
{
    public int CountNegatives(int[][] grid)
    {
        // Staircase walk from the bottom-left corner.
        int m = grid.Length, n = grid[0].Length;
        int r = m - 1, c = 0, count = 0;
        while (r >= 0 && c < n)
        {
            if (grid[r][c] < 0)
            {
                count += n - c; // grid[r][c..n-1] are all negative
                r--;
            }
            else
            {
                c++;
            }
        }
        return count;
    }
}
