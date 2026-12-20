public class Solution
{
    public int LongestNiceSubarray(int[] nums)
    {
        int used = 0; // OR of the window; bits never overlap inside a nice window
        int left = 0, best = 0;
        for (int right = 0; right < nums.Length; right++)
        {
            int x = nums[right];
            while ((used & x) != 0)
            {
                used ^= nums[left];
                left++;
            }
            used |= x;
            best = Math.Max(best, right - left + 1);
        }
        return best;
    }
}
