public class Solution
{
    public int[][] MatrixReshape(int[][] mat, int r, int c)
    {
        int m = mat.Length, n = mat[0].Length;
        if (m * n != r * c) return mat; // impossible: return the original matrix
        var result = new int[r][];
        for (int i = 0; i < r; i++) result[i] = new int[c];
        // Element number k in row-major order sits at (k / n, k % n) before and (k / c, k % c) after.
        for (int k = 0; k < m * n; k++) result[k / c][k % c] = mat[k / n][k % n];
        return result;
    }
}
