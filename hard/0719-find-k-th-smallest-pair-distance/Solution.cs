public class Solution
{
    public int SmallestDistancePair(int[] nums, int k)
    {
        var a = (int[])nums.Clone();
        Array.Sort(a);
        int n = a.Length;
        int lo = 0, hi = a[n - 1] - a[0];
        while (lo < hi)
        {
            int mid = lo + (hi - lo) / 2;
            if (CountAtMost(a, mid) >= k) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

    // number of pairs (i < j) with a[j] - a[i] <= d, by a sliding window
    private static long CountAtMost(int[] a, int d)
    {
        long count = 0;
        int left = 0;
        for (int right = 0; right < a.Length; right++)
        {
            while (a[right] - a[left] > d) left++;
            count += right - left;
        }
        return count;
    }
}
