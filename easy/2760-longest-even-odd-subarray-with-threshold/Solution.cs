public class Solution
{
    public int LongestAlternatingSubarray(int[] nums, int threshold)
    {
        int best = 0, cur = 0; // cur: length of the valid run ending at the current index
        for (int i = 0; i < nums.Length; i++)
        {
            int x = nums[i];
            if (x > threshold) cur = 0;
            else if (cur > 0 && x % 2 != nums[i - 1] % 2) cur++;
            else if (x % 2 == 0) cur = 1;
            else cur = 0;
            best = Math.Max(best, cur);
        }
        return best;
    }
}
