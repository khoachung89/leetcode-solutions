public class Solution
{
    // mid lies strictly between lo and hi
    private static bool Between(int lo, int mid, int hi) => Math.Min(lo, hi) < mid && mid < Math.Max(lo, hi);

    public int MinMovesToCaptureTheQueen(int a, int b, int c, int d, int e, int f)
    {
        // Rook along the row or the column, unless the bishop stands in the way
        if (a == e && !(c == a && Between(b, d, f))) return 1;
        if (b == f && !(d == b && Between(a, c, e))) return 1;
        // Bishop along a diagonal, unless the rook stands in the way
        if (c - d == e - f && !(a - b == e - f && Between(c, a, e))) return 1;
        if (c + d == e + f && !(a + b == e + f && Between(c, a, e))) return 1;
        // The rook can always do it in two moves
        return 2;
    }
}
