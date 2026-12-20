public class Solution
{
    public bool CanMeasureWater(int x, int y, int target)
    {
        // Every reachable total is a multiple of gcd(x, y) that fits in both jugs.
        if ((long)target > (long)x + y) return false;
        int a = x, b = y;
        while (b != 0) (a, b) = (b, a % b);
        return target % a == 0;
    }
}
