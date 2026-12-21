public class Solution
{
    public int FindClosest(int x, int y, int z)
    {
        int d1 = Math.Abs(x - z), d2 = Math.Abs(y - z);
        if (d1 == d2) return 0;
        return d1 < d2 ? 1 : 2;
    }
}
