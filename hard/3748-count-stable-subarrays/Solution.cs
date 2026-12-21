public class Solution
{
    public long[] CountStableSubarrays(int[] nums, int[][] queries)
    {
        int n = nums.Length;
        // start[j] / end[j]: first / last index of the maximal non-decreasing run holding j
        var start = new int[n];
        var end = new int[n];
        end[n - 1] = n - 1;
        for (int j = 1; j < n; j++) start[j] = nums[j - 1] <= nums[j] ? start[j - 1] : j;
        for (int j = n - 2; j >= 0; j--) end[j] = nums[j] <= nums[j + 1] ? end[j + 1] : j;
        // pre[j]: number of stable subarrays ending before index j
        var pre = new long[n + 1];
        for (int j = 0; j < n; j++) pre[j + 1] = pre[j] + (j - start[j] + 1);
        var ans = new long[queries.Length];
        for (int q = 0; q < queries.Length; q++)
        {
            int l = queries[q][0], r = queries[q][1];
            // inside [l, r] the run holding l is cut at l; later runs are whole
            int m = Math.Min(r, end[l]);
            long len = m - l + 1;
            ans[q] = len * (len + 1) / 2 + pre[r + 1] - pre[m + 1];
        }
        return ans;
    }
}
