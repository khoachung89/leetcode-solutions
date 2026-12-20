public class Solution
{
    public int MinSubArrayLen(int target, int[] nums)
    {
        int best = nums.Length + 1;
        long window = 0; // up to 1e5 * 1e4 fits in int, long is just a safety margin
        int left = 0;
        for (int right = 0; right < nums.Length; right++)
        {
            window += nums[right];
            // shrink while the window still reaches the target
            while (window >= target)
            {
                best = Math.Min(best, right - left + 1);
                window -= nums[left++];
            }
        }
        return best <= nums.Length ? best : 0;
    }
}
