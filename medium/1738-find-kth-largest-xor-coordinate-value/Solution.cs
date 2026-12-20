public class Solution
{
    public int KthLargestValue(int[][] matrix, int k)
    {
        int m = matrix.Length, n = matrix[0].Length;
        // pre[i+1, j+1] = XOR of the rectangle from (0, 0) to (i, j)
        var pre = new int[m + 1, n + 1];
        var values = new int[m * n];
        int idx = 0;
        for (int i = 0; i < m; i++)
        {
            for (int j = 0; j < n; j++)
            {
                pre[i + 1, j + 1] = pre[i, j + 1] ^ pre[i + 1, j] ^ pre[i, j] ^ matrix[i][j];
                values[idx++] = pre[i + 1, j + 1];
            }
        }
        Array.Sort(values);
        return values[values.Length - k];
    }
}
