public class Solution
{
    public int LongestString(int x, int y, int z)
    {
        // "AA" and "BB" must alternate; "AB" blocks all fit together.
        int pairs = 2 * Math.Min(x, y) + (x != y ? 1 : 0);
        return 2 * (pairs + z);
    }
}
