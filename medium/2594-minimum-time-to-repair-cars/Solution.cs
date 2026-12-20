public class Solution
{
    public long RepairCars(int[] ranks, int cars)
    {
        long lo = 1, hi = (long)ranks.Min() * cars * cars;
        while (lo < hi)
        {
            long mid = lo + (hi - lo) / 2;
            if (Repaired(ranks, mid) >= cars) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

    private static long Repaired(int[] ranks, long t)
    {
        long total = 0;
        foreach (int r in ranks)
        {
            total += Isqrt(t / r);
        }
        return total;
    }

    private static long Isqrt(long q)
    {
        long k = (long)Math.Sqrt(q);
        while (k * k > q) k--;
        while ((k + 1) * (k + 1) <= q) k++;
        return k;
    }
}
