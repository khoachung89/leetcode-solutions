public class Solution
{
    private long[] pre = Array.Empty<long>();
    private long[] tmp = Array.Empty<long>();
    private long lower, upper;

    public int CountRangeSum(int[] nums, int lower, int upper)
    {
        int n = nums.Length;
        pre = new long[n + 1]; // prefix sums can exceed the int range
        tmp = new long[n + 1];
        for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + nums[i];
        this.lower = lower;
        this.upper = upper;
        return SortCount(0, n + 1);
    }

    // Count pairs i < j in pre[lo, hi) with lower <= pre[j] - pre[i] <= upper,
    // and leave pre[lo, hi) sorted.
    private int SortCount(int lo, int hi)
    {
        if (hi - lo <= 1) return 0;
        int mid = (lo + hi) / 2;
        int count = SortCount(lo, mid) + SortCount(mid, hi);
        int a = mid, b = mid;
        for (int i = lo; i < mid; i++)
        {
            while (a < hi && pre[a] - pre[i] < lower) a++;
            while (b < hi && pre[b] - pre[i] <= upper) b++;
            count += b - a;
        }
        int x = lo, y = mid, t = lo;
        while (x < mid || y < hi)
            tmp[t++] = (y >= hi || (x < mid && pre[x] <= pre[y])) ? pre[x++] : pre[y++];
        Array.Copy(tmp, lo, pre, lo, hi - lo);
        return count;
    }
}
