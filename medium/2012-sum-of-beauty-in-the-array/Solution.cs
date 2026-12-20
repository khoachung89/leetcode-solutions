public class Solution
{
    public int SumOfBeauties(int[] nums)
    {
        int n = nums.Length;
        var suffixMin = new int[n];
        suffixMin[n - 1] = nums[n - 1];
        for (int i = n - 2; i >= 0; i--) suffixMin[i] = Math.Min(nums[i], suffixMin[i + 1]);
        int total = 0, prefixMax = nums[0];
        for (int i = 1; i < n - 1; i++)
        {
            if (prefixMax < nums[i] && nums[i] < suffixMin[i + 1]) total += 2;
            else if (nums[i - 1] < nums[i] && nums[i] < nums[i + 1]) total += 1;
            prefixMax = Math.Max(prefixMax, nums[i]);
        }
        return total;
    }
}
