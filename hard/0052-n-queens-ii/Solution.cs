public class Solution
{
    private int full;

    public int TotalNQueens(int n)
    {
        full = (1 << n) - 1; // n ones: every column of a row
        return Count(0, 0, 0);
    }

    // cols/diag/anti are bitmasks of columns attacked in the current row.
    private int Count(int cols, int diag, int anti)
    {
        if (cols == full) return 1;
        int total = 0;
        int free = full & ~(cols | diag | anti);
        while (free != 0)
        {
            int bit = free & -free; // lowest free column
            free ^= bit;
            total += Count(cols | bit, ((diag | bit) << 1) & full, (anti | bit) >> 1);
        }
        return total;
    }
}
