public class Solution
{
    public int DiagonalSum(int[][] mat)
    {
        int n = mat.Length;
        int total = 0;
        for (int i = 0; i < n; i++) total += mat[i][i] + mat[i][n - 1 - i];
        if (n % 2 == 1) total -= mat[n / 2][n / 2]; // the centre was counted twice
        return total;
    }
}
