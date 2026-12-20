public class Solution
{
    public int LongestSubarray(int[] nums)
    {
        int left = 0, zeros = 0, best = 0;
        for (int right = 0; right < nums.Length; right++)
        {
            if (nums[right] == 0) zeros++;
            while (zeros > 1)
            {
                if (nums[left] == 0) zeros--;
                left++;
            }
            // The window holds at most one zero; one element is always deleted.
            best = Math.Max(best, right - left);
        }
        return best;
    }
}
