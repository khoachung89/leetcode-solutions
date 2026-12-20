public class Solution
{
    public IList<int> GetRow(int rowIndex)
    {
        var row = new int[rowIndex + 1];
        Array.Fill(row, 1);
        for (int i = 2; i <= rowIndex; i++)
        {
            // Turn row i-1 into row i in place. Going right to left means
            // row[j - 1] is still the old value when row[j] needs it.
            for (int j = i - 1; j >= 1; j--) row[j] += row[j - 1];
        }
        return row;
    }
}
