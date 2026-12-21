public class Solution
{
    public int MirrorDistance(int n)
    {
        int rev = 0;
        for (int x = n; x > 0; x /= 10) rev = rev * 10 + x % 10;
        return Math.Abs(n - rev);
    }
}
