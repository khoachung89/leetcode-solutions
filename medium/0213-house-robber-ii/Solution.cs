public class Solution
{
    public int Rob(int[] nums)
    {
        int n = nums.Length;
        if (n == 1) return nums[0];
        // the first and last houses are neighbours, so at most one of them is robbed
        return Math.Max(RobLine(nums, 0, n - 2), RobLine(nums, 1, n - 1));
    }

    // best loot on nums[lo..hi] laid out in a straight line
    private static int RobLine(int[] nums, int lo, int hi)
    {
        int take = 0, skip = 0; // best with / without robbing the previous house
        for (int i = lo; i <= hi; i++)
        {
            int newTake = skip + nums[i];
            skip = Math.Max(take, skip);
            take = newTake;
        }
        return Math.Max(take, skip);
    }
}
