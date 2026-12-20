public class Solution
{
    public long KthSmallestProduct(int[] nums1, int[] nums2, long k)
    {
        long lo = -10_000_000_000L, hi = 10_000_000_000L;
        while (lo < hi)
        {
            long mid = lo + (hi - lo) / 2;
            if (CountAtMost(nums1, nums2, mid) >= k) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

    // number of pairs (a, b) with a * b <= x
    private static long CountAtMost(int[] nums1, int[] nums2, long x)
    {
        int m = nums2.Length;
        long total = 0;
        foreach (int a in nums1)
        {
            int lo = 0, hi = m;
            if (a >= 0)
            {
                // a * b does not decrease along nums2: count the prefix with a * b <= x
                while (lo < hi)
                {
                    int mid = (lo + hi) >> 1;
                    if ((long)a * nums2[mid] <= x) lo = mid + 1;
                    else hi = mid;
                }
                total += lo;
            }
            else
            {
                // a * b does not increase along nums2: count the suffix with a * b <= x
                while (lo < hi)
                {
                    int mid = (lo + hi) >> 1;
                    if ((long)a * nums2[mid] <= x) hi = mid;
                    else lo = mid + 1;
                }
                total += m - lo;
            }
        }
        return total;
    }
}
