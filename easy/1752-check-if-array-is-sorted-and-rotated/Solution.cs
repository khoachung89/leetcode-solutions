public class Solution
{
    public bool Check(int[] nums)
    {
        int n = nums.Length, drops = 0;
        for (int i = 0; i < n; i++)
            if (nums[i] > nums[(i + 1) % n]) drops++;
        return drops <= 1;
    }
}
