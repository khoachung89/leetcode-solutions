public class Solution
{
    public int[] SortArray(int[] nums)
    {
        var a = (int[])nums.Clone();
        var buf = new int[a.Length]; // one shared scratch buffer for every merge
        Sort(a, buf, 0, a.Length);
        return a;
    }

    private static void Sort(int[] a, int[] buf, int lo, int hi) // sorts a[lo..hi)
    {
        if (hi - lo <= 1) return;
        int mid = (lo + hi) / 2;
        Sort(a, buf, lo, mid);
        Sort(a, buf, mid, hi);
        int i = lo, j = mid, k = lo;
        while (i < mid && j < hi) buf[k++] = a[i] <= a[j] ? a[i++] : a[j++]; // <= keeps it stable
        while (i < mid) buf[k++] = a[i++];
        while (j < hi) buf[k++] = a[j++];
        Array.Copy(buf, lo, a, lo, hi - lo);
    }
}
