public class Solution
{
    public int ReversePairs(int[] nums)
    {
        var a = (int[])nums.Clone();
        var buf = new int[a.Length];
        return SortCount(a, buf, 0, a.Length);
    }

    // Sorts a[lo..hi) and returns the pairs inside it.
    private static int SortCount(int[] a, int[] buf, int lo, int hi)
    {
        if (hi - lo <= 1) return 0;
        int mid = lo + (hi - lo) / 2;
        int count = SortCount(a, buf, lo, mid) + SortCount(a, buf, mid, hi);
        int j = mid;
        for (int i = lo; i < mid; i++)
        {
            while (j < hi && a[i] > 2L * a[j]) j++; // 2L: doubling an int can overflow
            count += j - mid;
        }
        int x = lo, y = mid, k = lo;
        while (x < mid || y < hi)
        {
            if (y >= hi || (x < mid && a[x] <= a[y])) buf[k++] = a[x++];
            else buf[k++] = a[y++];
        }
        Array.Copy(buf, lo, a, lo, hi - lo);
        return count;
    }
}
