public class Solution
{
    private const long Cap = 4_000_000_000L; // any lcm above the answer range counts nothing

    private static long Gcd(long x, long y)
    {
        while (y != 0) { long t = x % y; x = y; y = t; }
        return x;
    }

    // x <= Cap and y <= 1e9, so the product fits in a long before capping
    private static long Lcm(long x, long y) => Math.Min(x / Gcd(x, y) * y, Cap);

    public int NthUglyNumber(int n, int a, int b, int c)
    {
        long ab = Lcm(a, b), ac = Lcm(a, c), bc = Lcm(b, c);
        long abc = Lcm(ab, c);
        long Count(long x) =>
            x / a + x / b + x / c - x / ab - x / ac - x / bc + x / abc;

        long lo = 1, hi = 2_000_000_000L;
        while (lo < hi)
        {
            long mid = (lo + hi) / 2;
            if (Count(mid) >= n) hi = mid;
            else lo = mid + 1;
        }
        return (int)lo;
    }
}
