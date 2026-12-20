public class Solution
{
    public void Rotate(int[][] matrix)
    {
        int n = matrix.Length;
        // 1. Transpose: swap across the main diagonal.
        for (int i = 0; i < n; i++)
        {
            for (int j = i + 1; j < n; j++)
            {
                (matrix[i][j], matrix[j][i]) = (matrix[j][i], matrix[i][j]);
            }
        }
        // 2. Mirror each row left to right.
        foreach (var row in matrix) Array.Reverse(row);
    }
}
