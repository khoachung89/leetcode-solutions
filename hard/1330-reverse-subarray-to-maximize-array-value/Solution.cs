public class Solution
{
    public int MaxValueAfterReverse(int[] nums)
    {
        int n = nums.Length;
        int baseSum = 0;
        for (int i = 0; i + 1 < n; i++) baseSum += Math.Abs(nums[i] - nums[i + 1]);
        int gain = 0;
        int maxOfMins = int.MinValue, minOfMaxs = int.MaxValue;
        for (int i = 0; i + 1 < n; i++)
        {
            int a = nums[i], b = nums[i + 1];
            gain = Math.Max(gain, Math.Abs(nums[0] - b) - Math.Abs(a - b));
            gain = Math.Max(gain, Math.Abs(a - nums[n - 1]) - Math.Abs(a - b));
            maxOfMins = Math.Max(maxOfMins, Math.Min(a, b));
            minOfMaxs = Math.Min(minOfMaxs, Math.Max(a, b));
        }
        if (n > 1) gain = Math.Max(gain, 2 * (maxOfMins - minOfMaxs));
        return baseSum + gain;
    }
}
