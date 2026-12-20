public class Solution
{
    public int CountHillValley(int[] nums)
    {
        int count = 0;
        int left = nums[0]; // last value different from the current run
        for (int i = 1; i < nums.Length - 1; i++)
        {
            if (nums[i] == nums[i + 1]) continue; // judge a run of equal values once, at its last element
            int x = nums[i];
            if ((x > left && x > nums[i + 1]) || (x < left && x < nums[i + 1])) count++;
            left = x;
        }
        return count;
    }
}
