public class Solution
{
    public long MaximumScore(int[] nums)
    {
        int n = nums.Length;
        // suffixMin[i] = min(nums[i..])
        var suffixMin = (int[])nums.Clone();
        for (int i = n - 2; i >= 0; i--) suffixMin[i] = Math.Min(nums[i], suffixMin[i + 1]);
        long best = long.MinValue;
        long prefix = 0;
        for (int i = 0; i < n - 1; i++)
        {
            prefix += nums[i];
            best = Math.Max(best, prefix - suffixMin[i + 1]);
        }
        return best;
    }
}
