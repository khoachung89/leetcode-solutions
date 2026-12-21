public class Solution
{
    public long MinimumTime(int[] d, int[] r)
    {
        long d1 = d[0], d2 = d[1], r1 = r[0], r2 = r[1];
        long both = r1 / Gcd(r1, r2) * r2;
        bool Ok(long t) =>
            t - t / r1 >= d1 && t - t / r2 >= d2 && t - t / both >= d1 + d2;
        long lo = 1, hi = 2 * (d1 + d2);
        while (lo < hi)
        {
            long mid = lo + (hi - lo) / 2;
            if (Ok(mid)) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

    private static long Gcd(long a, long b)
    {
        while (b != 0) (a, b) = (b, a % b);
        return a;
    }
}
