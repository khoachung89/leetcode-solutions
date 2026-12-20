public class Solution
{
    public int BulbSwitch(int n)
    {
        // Bulb k is toggled once per divisor of k; only perfect squares have an odd count.
        long r = (long)Math.Sqrt(n);
        while (r * r > n) r--; // guard against floating-point rounding
        while ((r + 1) * (r + 1) <= n) r++;
        return (int)r;
    }
}
