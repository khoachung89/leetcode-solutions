public class Solution
{
    public int UniquePaths(int m, int n)
    {
        // row[c] = number of paths to column c of the current row.
        // Every entry is at most the final answer, which LeetCode keeps within int range.
        var row = new int[n];
        Array.Fill(row, 1); // the top row: only one way (keep going right)
        for (int r = 1; r < m; r++)
        {
            for (int c = 1; c < n; c++) row[c] += row[c - 1]; // from above (old row[c]) + from the left
        }
        return row[n - 1];
    }
}
