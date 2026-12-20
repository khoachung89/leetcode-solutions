public class Solution
{
    public bool ValidTicTacToe(string[] board)
    {
        int x = 0, o = 0;
        foreach (var row in board)
            foreach (char ch in row)
            {
                if (ch == 'X') x++;
                else if (ch == 'O') o++;
            }
        if (o > x || x > o + 1) return false; // X moves first, players alternate
        if (Wins(board, 'X') && x != o + 1) return false; // after X's winning move X is one ahead
        if (Wins(board, 'O') && x != o) return false; // after O's winning move the counts are equal
        return true;
    }

    private static bool Wins(string[] b, char p)
    {
        for (int i = 0; i < 3; i++)
        {
            if (b[i][0] == p && b[i][1] == p && b[i][2] == p) return true;
            if (b[0][i] == p && b[1][i] == p && b[2][i] == p) return true;
        }
        return (b[0][0] == p && b[1][1] == p && b[2][2] == p) || (b[0][2] == p && b[1][1] == p && b[2][0] == p);
    }
}
