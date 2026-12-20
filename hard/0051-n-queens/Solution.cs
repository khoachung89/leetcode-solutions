public class Solution
{
    private int n;
    private int[] cols = Array.Empty<int>(); // cols[r] = column of the queen in row r
    private bool[] usedCol = Array.Empty<bool>(), usedDiag = Array.Empty<bool>(), usedAnti = Array.Empty<bool>();
    private List<IList<string>> result = new List<IList<string>>();

    public IList<IList<string>> SolveNQueens(int n)
    {
        this.n = n;
        cols = new int[n];
        usedCol = new bool[n];
        usedDiag = new bool[2 * n - 1]; // index row - col + n - 1
        usedAnti = new bool[2 * n - 1]; // index row + col
        result = new List<IList<string>>();
        Place(0);
        return result;
    }

    private void Place(int row)
    {
        if (row == n)
        {
            var board = new List<string>(n);
            foreach (int c in cols) board.Add(new string('.', c) + "Q" + new string('.', n - c - 1));
            result.Add(board);
            return;
        }
        for (int c = 0; c < n; c++)
        {
            int d = row - c + n - 1, a = row + c;
            if (usedCol[c] || usedDiag[d] || usedAnti[a]) continue;
            cols[row] = c;
            usedCol[c] = usedDiag[d] = usedAnti[a] = true;
            Place(row + 1);
            usedCol[c] = usedDiag[d] = usedAnti[a] = false;
        }
    }
}
