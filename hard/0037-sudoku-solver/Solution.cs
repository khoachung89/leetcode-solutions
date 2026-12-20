using System.Numerics;

public class Solution
{
    private const int All = 0x3FE; // bits 1..9

    // bit d of rows[r] / cols[c] / boxes[b] is set when digit d is already used there
    private readonly int[] rows = new int[9], cols = new int[9], boxes = new int[9];
    private readonly List<(int r, int c)> empty = new();
    private char[][] board;

    public void SolveSudoku(char[][] board)
    {
        this.board = board;
        for (int r = 0; r < 9; r++)
        {
            for (int c = 0; c < 9; c++)
            {
                if (board[r][c] == '.')
                {
                    empty.Add((r, c));
                }
                else
                {
                    int bit = 1 << (board[r][c] - '0');
                    rows[r] |= bit;
                    cols[c] |= bit;
                    boxes[Box(r, c)] |= bit;
                }
            }
        }
        Fill(0);
    }

    private static int Box(int r, int c) => r / 3 * 3 + c / 3;

    private int Candidates(int r, int c) => All & ~(rows[r] | cols[c] | boxes[Box(r, c)]);

    private bool Fill(int k)
    {
        if (k == empty.Count) return true;
        // pick the empty cell with the fewest candidates and move it to position k
        int best = k, bestCount = 10;
        for (int i = k; i < empty.Count; i++)
        {
            int cnt = BitOperations.PopCount((uint)Candidates(empty[i].r, empty[i].c));
            if (cnt < bestCount)
            {
                best = i;
                bestCount = cnt;
                if (cnt <= 1) break;
            }
        }
        if (bestCount == 0) return false; // dead end
        (empty[k], empty[best]) = (empty[best], empty[k]);
        var (r, c) = empty[k];
        int b = Box(r, c);
        int mask = Candidates(r, c);
        while (mask != 0)
        {
            int bit = mask & -mask; // lowest candidate
            mask ^= bit;
            rows[r] |= bit;
            cols[c] |= bit;
            boxes[b] |= bit;
            board[r][c] = (char)('0' + BitOperations.TrailingZeroCount(bit));
            if (Fill(k + 1)) return true;
            rows[r] ^= bit; // undo and try the next digit
            cols[c] ^= bit;
            boxes[b] ^= bit;
        }
        board[r][c] = '.';
        return false;
    }
}
