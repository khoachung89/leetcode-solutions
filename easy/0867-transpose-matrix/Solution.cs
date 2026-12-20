public class Solution
{
    public int[][] Transpose(int[][] matrix)
    {
        int m = matrix.Length, n = matrix[0].Length;
        // Row j of the result is column j of the input.
        var result = new int[n][];
        for (int j = 0; j < n; j++)
        {
            result[j] = new int[m];
            for (int i = 0; i < m; i++) result[j][i] = matrix[i][j];
        }
        return result;
    }
}
