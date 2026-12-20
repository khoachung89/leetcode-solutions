public class Solution
{
    public int CountSquares(int[][] matrix)
    {
        int n = matrix[0].Length;
        // side of the largest all-ones square ending at (row, j) = squares ending there
        var prev = new int[n];
        int total = 0;
        foreach (var row in matrix)
        {
            var cur = new int[n];
            for (int j = 0; j < n; j++)
            {
                if (row[j] == 1)
                {
                    cur[j] = j == 0 ? 1 : 1 + Math.Min(prev[j], Math.Min(cur[j - 1], prev[j - 1]));
                    total += cur[j];
                }
            }
            prev = cur;
        }
        return total;
    }
}
