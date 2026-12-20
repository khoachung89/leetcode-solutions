public class Solution
{
    public int[][] RestoreMatrix(int[] rowSum, int[] colSum)
    {
        int rows = rowSum.Length, cols = colSum.Length;
        var r = (int[])rowSum.Clone(); // remaining sums; copies keep the inputs untouched
        var c = (int[])colSum.Clone();
        var mat = new int[rows][];
        for (int k = 0; k < rows; k++) mat[k] = new int[cols];
        int i = 0, j = 0;
        while (i < rows && j < cols)
        {
            int v = Math.Min(r[i], c[j]); // the most this cell can hold
            mat[i][j] = v;
            r[i] -= v;
            c[j] -= v;
            if (r[i] == 0) i++; // row i is satisfied: the rest of it stays 0
            else j++; // otherwise column j is satisfied
        }
        return mat;
    }
}
