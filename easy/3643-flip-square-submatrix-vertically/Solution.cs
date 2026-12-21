public class Solution
{
    public int[][] ReverseSubmatrix(int[][] grid, int x, int y, int k)
    {
        int top = x, bottom = x + k - 1;
        while (top < bottom)
        {
            for (int c = y; c < y + k; c++)
            {
                (grid[top][c], grid[bottom][c]) = (grid[bottom][c], grid[top][c]);
            }
            top++;
            bottom--;
        }
        return grid;
    }
}
