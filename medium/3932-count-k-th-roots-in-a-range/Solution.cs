public class Solution
{
    public int CountKthRoots(int l, int r, int k)
    {
        // x^k <= limit, stopping as soon as the product passes limit
        bool PowerAtMost(long x, long limit)
        {
            long p = 1;
            for (int i = 0; i < k; i++)
            {
                p *= x;
                if (p > limit) return false;
            }
            return true;
        }
        // number of x >= 0 with x^k <= limit
        long AtMost(long limit)
        {
            if (limit < 0) return 0;
            long lo = 0, hi = Math.Max(limit, 1);
            while (lo < hi)
            {
                long mid = (lo + hi + 1) / 2;
                if (PowerAtMost(mid, limit)) lo = mid;
                else hi = mid - 1;
            }
            return lo + 1;
        }
        return (int)(AtMost(r) - AtMost((long)l - 1));
    }
}
