public class Solution
{
    public int MinSpeedOnTime(int[] dist, double hour)
    {
        long limit = (long)Math.Round(hour * 100); // hour has at most two decimals: work in hundredths
        int lo = 1, hi = 10_000_000;
        if (!OnTime(dist, limit, hi)) return -1;
        while (lo < hi)
        {
            int mid = lo + (hi - lo) / 2;
            if (OnTime(dist, limit, mid)) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

    private static bool OnTime(int[] dist, long limit, long v)
    {
        long whole = 0; // every train but the last waits for the next whole hour
        for (int i = 0; i < dist.Length - 1; i++)
        {
            whole += (dist[i] + v - 1) / v;
            if (whole * 100 >= limit) return false;
        }
        long rem = limit - whole * 100; // hundredths of an hour left for the last train
        return dist[dist.Length - 1] * 100L <= rem * v; // rem * v <= 1e11 * 1e7, fits in long
    }
}
