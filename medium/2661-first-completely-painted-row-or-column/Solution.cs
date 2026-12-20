public class Solution
{
    public int FirstCompleteIndex(int[] arr, int[][] mat)
    {
        int m = mat.Length, n = mat[0].Length;
        var rowOf = new int[m * n + 1];
        var colOf = new int[m * n + 1];
        for (int r = 0; r < m; r++)
            for (int c = 0; c < n; c++)
            {
                rowOf[mat[r][c]] = r;
                colOf[mat[r][c]] = c;
            }
        var rowCnt = new int[m];
        var colCnt = new int[n];
        for (int i = 0; i < arr.Length; i++)
        {
            int r = rowOf[arr[i]], c = colOf[arr[i]];
            rowCnt[r]++;
            colCnt[c]++;
            if (rowCnt[r] == n || colCnt[c] == m) return i;
        }
        return -1;
    }
}
