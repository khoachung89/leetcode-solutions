public class Solution
{
    public int MinOperations(int[] nums)
    {
        int n = nums.Length, ops = 0;
        for (int i = 0; i + 2 < n; i++)
        {
            if (nums[i] == 0)
            {
                // the leftmost 0 can only be fixed by the window starting here
                nums[i] ^= 1;
                nums[i + 1] ^= 1;
                nums[i + 2] ^= 1;
                ops++;
            }
        }
        return nums[n - 2] == 1 && nums[n - 1] == 1 ? ops : -1;
    }
}
