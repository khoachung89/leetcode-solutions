public class NumMatrix
{
    // pre[r, c] = sum of the rectangle made of the first r rows and first c columns
    private readonly int[,] pre;

    public NumMatrix(int[][] matrix)
    {
        int rows = matrix.Length, cols = matrix[0].Length;
        pre = new int[rows + 1, cols + 1];
        for (int r = 0; r < rows; r++)
            for (int c = 0; c < cols; c++)
                pre[r + 1, c + 1] = matrix[r][c] + pre[r, c + 1] + pre[r + 1, c] - pre[r, c];
    }

    public int SumRegion(int row1, int col1, int row2, int col2) =>
        pre[row2 + 1, col2 + 1] - pre[row1, col2 + 1] - pre[row2 + 1, col1] + pre[row1, col1];
}
