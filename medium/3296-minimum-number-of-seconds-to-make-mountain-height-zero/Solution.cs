public class Solution
{
    // largest x with x(x+1)/2 <= c
    static long MaxSteps(long c)
    {
        long x = (long)((Math.Sqrt(8.0 * c + 1) - 1) / 2);
        while (x > 0 && x * (x + 1) / 2 > c) x--;
        while ((x + 1) * (x + 2) / 2 <= c) x++;
        return x;
    }

    public long MinNumberOfSeconds(int mountainHeight, int[] workerTimes)
    {
        long h = mountainHeight;
        long lo = 1, hi = (long)workerTimes.Min() * h * (h + 1) / 2;
        while (lo < hi)
        {
            long mid = lo + (hi - lo) / 2;
            long total = 0;
            foreach (int t in workerTimes)
            {
                total += MaxSteps(mid / t);
                if (total >= h) break;
            }
            if (total >= h) hi = mid; else lo = mid + 1;
        }
        return lo;
    }
}
