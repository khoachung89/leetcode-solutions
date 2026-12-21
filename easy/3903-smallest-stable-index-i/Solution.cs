public class Solution
{
    public int FirstStableIndex(int[] nums, int k)
    {
        int n = nums.Length;
        var suffixMin = new int[n];
        int cur = nums[n - 1];
        for (int i = n - 1; i >= 0; i--)
        {
            cur = Math.Min(cur, nums[i]);
            suffixMin[i] = cur;
        }
        int prefixMax = nums[0];
        for (int i = 0; i < n; i++)
        {
            prefixMax = Math.Max(prefixMax, nums[i]);
            if ((long)prefixMax - suffixMin[i] <= k) return i;
        }
        return -1;
    }
}
