public class Solution
{
    public int MinFallingPathSum(int[][] matrix)
    {
        int n = matrix.Length;
        var prev = (int[])matrix[0].Clone(); // best path sum ending at each cell of the row above
        for (int r = 1; r < n; r++)
        {
            var cur = new int[n];
            for (int c = 0; c < n; c++)
            {
                int best = prev[c];
                if (c > 0) best = Math.Min(best, prev[c - 1]);
                if (c < n - 1) best = Math.Min(best, prev[c + 1]);
                cur[c] = matrix[r][c] + best;
            }
            prev = cur;
        }
        return prev.Min();
    }
}
