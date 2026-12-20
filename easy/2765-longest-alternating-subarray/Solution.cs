public class Solution
{
    public int AlternatingSubarray(int[] nums)
    {
        int n = nums.Length, best = -1, i = 0;
        while (i < n - 1)
        {
            if (nums[i + 1] - nums[i] != 1)
            {
                i++;
                continue;
            }
            // differences must go +1, -1, +1, ... from index i
            int j = i + 1;
            while (j + 1 < n && nums[j + 1] - nums[j] == ((j + 1 - i) % 2 == 1 ? 1 : -1)) j++;
            best = Math.Max(best, j - i + 1);
            i = j; // the last element may start the next run
        }
        return best;
    }
}
