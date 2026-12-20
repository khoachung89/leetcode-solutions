public class Solution
{
    public long MinimumTime(int[] time, int totalTrips)
    {
        long lo = 1, hi = (long)time.Min() * totalTrips;
        while (lo < hi)
        {
            long mid = lo + (hi - lo) / 2;
            if (Enough(time, mid, totalTrips)) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

    private static bool Enough(int[] time, long t, long totalTrips)
    {
        long trips = 0;
        foreach (int x in time)
        {
            trips += t / x;
            if (trips >= totalTrips) return true;
        }
        return false;
    }
}
