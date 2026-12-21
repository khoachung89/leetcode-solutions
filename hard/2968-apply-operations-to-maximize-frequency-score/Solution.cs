public class Solution
{
    public int MaxFrequencyScore(int[] nums, long k)
    {
        var a = (int[])nums.Clone();
        Array.Sort(a);
        int n = a.Length;
        var pre = new long[n + 1];
        for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + a[i];
        // operations to turn a[l..r] into its median a[m]
        long Cost(int l, int r)
        {
            int m = (l + r) / 2;
            long left = (long)a[m] * (m - l) - (pre[m] - pre[l]);
            long right = pre[r + 1] - pre[m + 1] - (long)a[m] * (r - m);
            return left + right;
        }
        int best = 0, lo = 0;
        for (int r = 0; r < n; r++)
        {
            while (Cost(lo, r) > k) lo++;
            best = Math.Max(best, r - lo + 1);
        }
        return best;
    }
}
