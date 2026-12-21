public class Solution
{
    public long MinimumMaxValue(int n, int index, int value)
    {
        if (value == 1) return -1; // gcd(1, x) = 1, so 1 can have no neighbour
        long p = value;
        if (value % 2 == 0) p = 2;
        else
        {
            for (long f = 3; f * f <= value; f += 2)
            {
                if (value % f == 0) { p = f; break; }
            }
        }
        // Longest chain below value: an even value steps down by 2; an odd value first drops by p.
        long longestBelow = value % 2 == 0 ? value / 2 - 1 : (value - p) / 2;
        if (longestBelow < index) return -1;
        long after = (long)n - 1 - index;
        if (after == 0) return value;
        if (value % 2 == 0) return value + 2 * after;
        return value + p + 2 * (after - 1);
    }
}
