public class Solution
{
    public IList<IList<int>> Generate(int numRows)
    {
        var rows = new List<IList<int>>();
        for (int i = 0; i < numRows; i++)
        {
            var row = new int[i + 1];
            row[0] = row[i] = 1;
            // Each inner entry is the sum of the two entries just above it.
            for (int j = 1; j < i; j++) row[j] = rows[i - 1][j - 1] + rows[i - 1][j];
            rows.Add(row);
        }
        return rows;
    }
}
