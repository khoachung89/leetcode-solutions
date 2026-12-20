public class Solution
{
    public int OddCells(int m, int n, int[][] indices)
    {
        var rowOdd = new bool[m];
        var colOdd = new bool[n];
        foreach (var idx in indices)
        {
            rowOdd[idx[0]] = !rowOdd[idx[0]];
            colOdd[idx[1]] = !colOdd[idx[1]];
        }
        int oddRows = rowOdd.Count(b => b);
        int oddCols = colOdd.Count(b => b);
        // A cell is odd when exactly one of its row and column was hit an odd number of times.
        return oddRows * (n - oddCols) + oddCols * (m - oddRows);
    }
}
