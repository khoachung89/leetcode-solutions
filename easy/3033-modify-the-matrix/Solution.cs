public class Solution
{
    public int[][] ModifiedMatrix(int[][] matrix)
    {
        int m = matrix.Length, n = matrix[0].Length;
        for (int j = 0; j < n; j++)
        {
            int colMax = int.MinValue;
            for (int i = 0; i < m; i++) colMax = Math.Max(colMax, matrix[i][j]);
            for (int i = 0; i < m; i++) if (matrix[i][j] == -1) matrix[i][j] = colMax;
        }
        return matrix;
    }
}
