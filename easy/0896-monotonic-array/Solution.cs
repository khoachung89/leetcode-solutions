public class Solution
{
    public bool IsMonotonic(int[] nums)
    {
        bool up = true, down = true;
        for (int i = 1; i < nums.Length; i++)
        {
            if (nums[i] > nums[i - 1]) down = false; // one rise rules out non-increasing
            else if (nums[i] < nums[i - 1]) up = false; // one fall rules out non-decreasing
        }
        return up || down;
    }
}
