public class Solution
{
    public int ArrangeCoins(int n)
    {
        // largest k with k * (k + 1) / 2 <= n; long because mid * (mid + 1) overflows int
        long lo = 0, hi = n;
        while (lo < hi)
        {
            long mid = (lo + hi + 1) / 2; // upper middle so the loop always shrinks
            if (mid * (mid + 1) / 2 <= n) lo = mid;
            else hi = mid - 1;
        }
        return (int)lo;
    }
}
