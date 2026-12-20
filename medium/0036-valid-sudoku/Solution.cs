public class Solution
{
    public bool IsValidSudoku(char[][] board)
    {
        // one bitmask per row, column and 3x3 box; bit d set = digit d already seen
        var rows = new int[9];
        var cols = new int[9];
        var boxes = new int[9];
        for (int r = 0; r < 9; r++)
        {
            for (int c = 0; c < 9; c++)
            {
                char ch = board[r][c];
                if (ch == '.') continue;
                int bit = 1 << (ch - '0');
                int b = (r / 3) * 3 + c / 3;
                if ((rows[r] & bit) != 0 || (cols[c] & bit) != 0 || (boxes[b] & bit) != 0) return false;
                rows[r] |= bit;
                cols[c] |= bit;
                boxes[b] |= bit;
            }
        }
        return true;
    }
}
