public class Solution
{
    public double FindMaxAverage(int[] nums, int k)
    {
        long window = 0;
        for (int i = 0; i < k; i++) window += nums[i];
        long best = window;
        for (int i = k; i < nums.Length; i++)
        {
            window += nums[i] - nums[i - k]; // slide: add the new element, drop the oldest
            best = Math.Max(best, window);
        }
        return (double)best / k;
    }
}
