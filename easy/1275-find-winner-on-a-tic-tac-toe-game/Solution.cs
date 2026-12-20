public class Solution
{
    public string Tictactoe(int[][] moves)
    {
        // Player A adds +1 to each line it touches, player B adds -1.
        // A line whose total reaches +3 or -3 is three in a row.
        var rows = new int[3];
        var cols = new int[3];
        int diag = 0, anti = 0;
        for (int k = 0; k < moves.Length; k++)
        {
            int r = moves[k][0], c = moves[k][1];
            int d = k % 2 == 0 ? 1 : -1;
            rows[r] += d;
            cols[c] += d;
            if (r == c) diag += d;
            if (r + c == 2) anti += d;
            if (Math.Abs(rows[r]) == 3 || Math.Abs(cols[c]) == 3 ||
                Math.Abs(diag) == 3 || Math.Abs(anti) == 3)
            {
                return d == 1 ? "A" : "B";
            }
        }
        return moves.Length == 9 ? "Draw" : "Pending";
    }
}
