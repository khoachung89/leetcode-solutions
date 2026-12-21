public class Solution
{
    public int MinimumSum(int[] nums)
    {
        int n = nums.Length;
        var suffixMin = new int[n + 1]; // suffixMin[i] = min(nums[i..])
        suffixMin[n] = int.MaxValue;
        for (int i = n - 1; i >= 0; i--) suffixMin[i] = Math.Min(nums[i], suffixMin[i + 1]);
        long best = long.MaxValue;
        int prefixMin = nums[0]; // min(nums[0..j-1])
        for (int j = 1; j < n - 1; j++)
        {
            int right = suffixMin[j + 1];
            if (prefixMin < nums[j] && right < nums[j])
                best = Math.Min(best, (long)prefixMin + nums[j] + right);
            prefixMin = Math.Min(prefixMin, nums[j]);
        }
        return best == long.MaxValue ? -1 : (int)best;
    }
}
