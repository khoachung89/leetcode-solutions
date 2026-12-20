public class Solution
{
    public int LargestSubmatrix(int[][] matrix)
    {
        int cols = matrix[0].Length;
        var heights = new int[cols]; // consecutive 1s ending at the current row, per column
        var ordered = new int[cols];
        int best = 0;
        foreach (var row in matrix)
        {
            for (int c = 0; c < cols; c++)
            {
                heights[c] = row[c] == 1 ? heights[c] + 1 : 0;
            }
            Array.Copy(heights, ordered, cols);
            Array.Sort(ordered, (a, b) => b.CompareTo(a));
            for (int k = 0; k < cols && ordered[k] > 0; k++)
            {
                // the k + 1 tallest columns all reach at least height ordered[k]
                best = Math.Max(best, ordered[k] * (k + 1));
            }
        }
        return best;
    }
}
