public class Solution
{
    public IList<int> LuckyNumbers(int[][] matrix)
    {
        var rowMins = new HashSet<int>(matrix.Select(row => row.Min()));
        var result = new List<int>();
        for (int c = 0; c < matrix[0].Length; c++)
        {
            int colMax = int.MinValue;
            foreach (var row in matrix) colMax = Math.Max(colMax, row[c]);
            // Values are distinct, so a column maximum that is also a row minimum is lucky.
            if (rowMins.Contains(colMax)) result.Add(colMax);
        }
        return result;
    }
}
