public class Solution
{
    public long MinSumSquareDiff(int[] nums1, int[] nums2, int k1, int k2)
    {
        int n = nums1.Length;
        var diffs = new long[n];
        long sum = 0, maxD = 0;
        for (int i = 0; i < n; i++)
        {
            diffs[i] = Math.Abs((long)nums1[i] - nums2[i]);
            sum += diffs[i];
            maxD = Math.Max(maxD, diffs[i]);
        }
        long k = (long)k1 + k2; // a step on either array shrinks one gap by 1
        if (sum <= k) return 0;
        long Cost(long x)
        {
            long s = 0;
            foreach (long d in diffs) if (d > x) s += d - x;
            return s;
        }
        long lo = 0, hi = maxD; // smallest cap x with Cost(x) <= k
        while (lo < hi)
        {
            long mid = (lo + hi) / 2;
            if (Cost(mid) <= k) hi = mid;
            else lo = mid + 1;
        }
        long x = lo;
        long rem = k - Cost(x); // leftover steps: lower `rem` gaps from x to x - 1
        long total = 0;
        foreach (long d in diffs)
        {
            long v = Math.Min(d, x);
            total += v * v;
        }
        return total - rem * (2 * x - 1);
    }
}
