public class Solution
{
    public int[] RowAndMaximumOnes(int[][] mat)
    {
        int bestRow = 0, bestCount = -1;
        for (int i = 0; i < mat.Length; i++)
        {
            int ones = mat[i].Sum();
            if (ones > bestCount) { bestRow = i; bestCount = ones; } // strict: smallest index wins ties
        }
        return new[] { bestRow, bestCount };
    }
}
