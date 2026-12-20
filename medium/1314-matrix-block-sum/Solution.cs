public class Solution
{
    public int[][] MatrixBlockSum(int[][] mat, int k)
    {
        int m = mat.Length, n = mat[0].Length;
        // pre[i, j] = sum of mat[0..i-1][0..j-1]
        var pre = new int[m + 1, n + 1];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < n; j++)
                pre[i + 1, j + 1] = mat[i][j] + pre[i, j + 1] + pre[i + 1, j] - pre[i, j];
        var ans = new int[m][];
        for (int i = 0; i < m; i++)
        {
            ans[i] = new int[n];
            int r1 = Math.Max(0, i - k), r2 = Math.Min(m, i + k + 1);
            for (int j = 0; j < n; j++)
            {
                int c1 = Math.Max(0, j - k), c2 = Math.Min(n, j + k + 1);
                ans[i][j] = pre[r2, c2] - pre[r1, c2] - pre[r2, c1] + pre[r1, c1];
            }
        }
        return ans;
    }
}
