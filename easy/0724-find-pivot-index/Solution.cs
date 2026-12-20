public class Solution
{
    public int PivotIndex(int[] nums)
    {
        int total = 0;
        foreach (var x in nums) total += x;
        int left = 0;
        for (int i = 0; i < nums.Length; i++)
        {
            if (left == total - left - nums[i]) return i;
            left += nums[i];
        }
        return -1;
    }
}
