public class Solution
{
    public int WaysToSplit(int[] nums)
    {
        const long MOD = 1_000_000_007;
        int n = nums.Length;
        var pre = new long[n + 1];
        for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + nums[i];
        long total = pre[n];
        long ways = 0;
        int lo = 0, hi = 0; // range [lo, hi) of valid cut points j for the current i
        // left = pre[i], mid = pre[j] - pre[i], right = total - pre[j], 1 <= i < j < n
        for (int i = 1; i < n - 1; i++)
        {
            if (3 * pre[i] > total) break; // left part already exceeds a third
            lo = Math.Max(lo, i + 1);
            while (lo < n && pre[lo] < 2 * pre[i]) lo++; // need mid >= left
            hi = Math.Max(hi, lo);
            while (hi < n && 2 * pre[hi] <= total + pre[i]) hi++; // need mid <= right
            ways += hi - lo;
        }
        return (int)(ways % MOD);
    }
}
