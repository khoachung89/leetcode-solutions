public class Solution
{
    private static int MaxCol(int[] row)
    {
        int j = 0;
        for (int k = 1; k < row.Length; k++) if (row[k] > row[j]) j = k;
        return j;
    }

    public int[] FindPeakGrid(int[][] mat)
    {
        int lo = 0, hi = mat.Length - 1;
        while (lo < hi)
        {
            int mid = (lo + hi) / 2;
            int j = MaxCol(mat[mid]); // the row's maximum beats its left and right neighbours
            if (mat[mid][j] < mat[mid + 1][j]) lo = mid + 1; // a peak lies below
            else hi = mid; // the peak is in rows lo..mid
        }
        return new[] { lo, MaxCol(mat[lo]) };
    }
}
