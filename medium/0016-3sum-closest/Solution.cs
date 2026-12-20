public class Solution
{
    public int ThreeSumClosest(int[] nums, int target)
    {
        Array.Sort(nums);
        int n = nums.Length;
        int best = nums[0] + nums[1] + nums[2];
        for (int i = 0; i < n - 2; i++)
        {
            int lo = i + 1, hi = n - 1;
            while (lo < hi)
            {
                int total = nums[i] + nums[lo] + nums[hi];
                if (Math.Abs(total - target) < Math.Abs(best - target)) best = total;
                if (total < target) lo++;
                else if (total > target) hi--;
                else return total; // exact hit cannot be beaten
            }
        }
        return best;
    }
}
