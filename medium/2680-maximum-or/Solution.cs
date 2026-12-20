public class Solution
{
    public long MaximumOr(int[] nums, int k)
    {
        int n = nums.Length;
        var suffix = new long[n + 1]; // suffix[i] = OR of nums[i:]
        for (int i = n - 1; i >= 0; i--) suffix[i] = suffix[i + 1] | nums[i];
        long best = 0, prefix = 0; // prefix = OR of nums[:i]
        for (int i = 0; i < n; i++)
        {
            // Spend all k doublings on nums[i].
            best = Math.Max(best, prefix | ((long)nums[i] << k) | suffix[i + 1]);
            prefix |= nums[i];
        }
        return best;
    }
}
