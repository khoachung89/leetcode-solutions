public class Solution
{
    public long CountStableSubarrays(int[] nums)
    {
        int n = nums.Length;
        var pre = new long[n + 1];
        for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + nums[i];
        // sum(nums[l+1..r-1]) = pre[r] - pre[l+1]; it must equal nums[l] == nums[r]
        var seen = new Dictionary<(int, long), long>();
        long count = 0;
        for (int r = 2; r < n; r++)
        {
            int l = r - 2;
            var key = (nums[l], pre[l + 1] + nums[l]);
            seen[key] = seen.GetValueOrDefault(key) + 1;
            count += seen.GetValueOrDefault((nums[r], pre[r]));
        }
        return count;
    }
}
