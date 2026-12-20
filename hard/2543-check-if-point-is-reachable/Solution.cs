public class Solution
{
    public bool IsReachable(int targetX, int targetY)
    {
        int a = targetX, b = targetY;
        while (b != 0) (a, b) = (b, a % b);
        // reachable exactly when the gcd is a power of two
        return (a & (a - 1)) == 0;
    }
}
