public class Solution
{
    public long MaximumProduct(int[] nums, int m)
    {
        long best = long.MinValue;
        long lo = nums[0], hi = nums[0]; // min and max of nums[0..j-m+1]
        for (int j = m - 1; j < nums.Length; j++)
        {
            int i = j - m + 1;
            lo = Math.Min(lo, nums[i]);
            hi = Math.Max(hi, nums[i]);
            best = Math.Max(best, Math.Max(nums[j] * lo, nums[j] * hi));
        }
        return best;
    }
}
