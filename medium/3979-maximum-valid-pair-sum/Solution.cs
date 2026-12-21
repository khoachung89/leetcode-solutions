public class Solution
{
    public int MaxValidPairSum(int[] nums, int k)
    {
        int best = 0;
        int prefixMax = 0; // max of nums[0..j-k]
        for (int j = k; j < nums.Length; j++)
        {
            prefixMax = Math.Max(prefixMax, nums[j - k]);
            best = Math.Max(best, prefixMax + nums[j]); // at most 2e9, fits in int
        }
        return best;
    }
}
