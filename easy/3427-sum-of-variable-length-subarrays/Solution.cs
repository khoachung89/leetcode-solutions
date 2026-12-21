public class Solution
{
    public int SubarraySum(int[] nums)
    {
        int n = nums.Length;
        var prefix = new int[n + 1];
        for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] + nums[i];
        int total = 0;
        for (int i = 0; i < n; i++)
        {
            int start = Math.Max(0, i - nums[i]);
            total += prefix[i + 1] - prefix[start];
        }
        return total;
    }
}
