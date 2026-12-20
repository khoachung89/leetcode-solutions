public class Solution
{
    public bool CanBeIncreasing(int[] nums)
    {
        bool removed = false;
        int prev = nums[0]; // last kept value
        for (int i = 1; i < nums.Length; i++)
        {
            if (nums[i] > prev)
            {
                prev = nums[i];
                continue;
            }
            if (removed) return false;
            removed = true;
            // Drop nums[i - 1] if nums[i] still fits after nums[i - 2];
            // otherwise drop nums[i] and keep prev as it is.
            if (i == 1 || nums[i] > nums[i - 2]) prev = nums[i];
        }
        return true;
    }
}
