public class Solution
{
    public int MaximumCount(int[] nums)
    {
        int negatives = FirstAtLeast(nums, 0); // everything before the first value >= 0
        int positives = nums.Length - FirstAtLeast(nums, 1); // everything from the first value >= 1
        return Math.Max(negatives, positives);
    }

    private static int FirstAtLeast(int[] nums, int target)
    {
        int lo = 0, hi = nums.Length;
        while (lo < hi)
        {
            int mid = (lo + hi) / 2;
            if (nums[mid] < target) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
}
