public class Solution
{
    public int[][] DiagonalSort(int[][] mat)
    {
        int m = mat.Length, n = mat[0].Length;
        void SortFrom(int r0, int c0)
        {
            int len = Math.Min(m - r0, n - c0);
            var values = new int[len];
            for (int k = 0; k < len; k++) values[k] = mat[r0 + k][c0 + k];
            Array.Sort(values);
            for (int k = 0; k < len; k++) mat[r0 + k][c0 + k] = values[k];
        }
        for (int c = 0; c < n; c++) SortFrom(0, c);
        for (int r = 1; r < m; r++) SortFrom(r, 0);
        return mat;
    }
}
