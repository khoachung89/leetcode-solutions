public class Solution
{
    public int[] GetFinalState(int[] nums, int k, int multiplier)
    {
        // the array is small: find the first minimum each time
        for (int op = 0; op < k; op++)
        {
            int best = 0;
            for (int i = 1; i < nums.Length; i++) if (nums[i] < nums[best]) best = i;
            nums[best] *= multiplier;
        }
        return nums;
    }
}
