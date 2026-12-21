public class Solution
{
    // first index with arr[i] >= x
    private static int LowerBound(int[] arr, long x)
    {
        int lo = 0, hi = arr.Length;
        while (lo < hi)
        {
            int mid = (lo + hi) / 2;
            if (arr[mid] < x) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    public int MaxFrequency(int[] nums, int k, int numOperations)
    {
        var a = (int[])nums.Clone();
        Array.Sort(a);
        int n = a.Length, best = 0;
        // target equal to an existing value v: its copies are free, the others in [v-k, v+k] cost one operation each
        for (int i = 0; i < n;)
        {
            int j = i;
            while (j < n && a[j] == a[i]) j++;
            int reach = LowerBound(a, (long)a[i] + k + 1) - LowerBound(a, (long)a[i] - k);
            best = Math.Max(best, Math.Min(reach, j - i + numOperations));
            i = j;
        }
        // any target: every element changed, so count the most values inside a window of width 2k
        int left = 0;
        for (int right = 0; right < n; right++)
        {
            while ((long)a[right] - a[left] > 2L * k) left++;
            best = Math.Max(best, Math.Min(right - left + 1, numOperations));
        }
        return best;
    }
}
