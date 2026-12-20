public class Solution
{
    public int LongestOnes(int[] nums, int k)
    {
        // Window [left, right] may contain at most k zeros (the ones we flip).
        int left = 0, zeros = 0, best = 0;
        for (int right = 0; right < nums.Length; right++)
        {
            if (nums[right] == 0) zeros++;
            while (zeros > k)
            {
                if (nums[left] == 0) zeros--;
                left++;
            }
            best = Math.Max(best, right - left + 1);
        }
        return best;
    }
}
