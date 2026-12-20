public class Solution
{
    public bool IsToeplitzMatrix(int[][] matrix)
    {
        // Every diagonal is constant exactly when each cell equals its upper-left neighbour.
        for (int r = 1; r < matrix.Length; r++)
            for (int c = 1; c < matrix[0].Length; c++)
                if (matrix[r][c] != matrix[r - 1][c - 1]) return false;
        return true;
    }
}
