public class Solution
{
    public int MinMoves(int sx, int sy, int tx, int ty)
    {
        // Walk backwards from the target: the last move is (almost always) forced.
        long x = tx, y = ty;
        int moves = 0;
        while (true)
        {
            if (x == sx && y == sy) return moves;
            if (x < sx || y < sy) return -1; // coordinates never shrink going forward
            if (x == y)
            {
                // (t, t) comes from (0, t) or (t, 0); only a start with a zero coordinate can use either
                if (x == 0) return -1;
                if (sx == 0) x = 0;
                else if (sy == 0) y = 0;
                else return -1;
            }
            else if (x > y)
            {
                if (x >= 2 * y)
                {
                    if (x % 2 != 0) return -1; // x was the larger coordinate, so it doubled
                    x /= 2;
                }
                else
                {
                    x -= y; // y was the larger coordinate, so y was added to x
                }
            }
            else
            {
                if (y >= 2 * x)
                {
                    if (y % 2 != 0) return -1;
                    y /= 2;
                }
                else
                {
                    y -= x;
                }
            }
            moves++;
        }
    }
}
