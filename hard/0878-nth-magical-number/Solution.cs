public class Solution
{
    public int NthMagicalNumber(int n, int a, int b)
    {
        const long MOD = 1_000_000_007;
        long lcm = (long)a / Gcd(a, b) * b;
        // count(x) never decreases, so binary search the smallest x with count(x) >= n.
        long lo = Math.Min(a, b), hi = (long)n * Math.Min(a, b);
        while (lo < hi)
        {
            long mid = lo + (hi - lo) / 2;
            long count = mid / a + mid / b - mid / lcm; // inclusion-exclusion
            if (count >= n) hi = mid;
            else lo = mid + 1;
        }
        return (int)(lo % MOD);
    }

    private static long Gcd(long x, long y) => y == 0 ? x : Gcd(y, x % y);
}
