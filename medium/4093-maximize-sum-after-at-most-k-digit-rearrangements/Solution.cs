public class Solution
{
    public long MaximizeSum(int[] nums, int k)
    {
        long total = 0;
        var gains = new long[nums.Length];
        for (int i = 0; i < nums.Length; i++)
        {
            total += nums[i];
            // Gain of rearranging one number: digits sorted from largest to smallest, minus the original.
            char[] digits = nums[i].ToString().ToCharArray();
            Array.Sort(digits);
            Array.Reverse(digits);
            gains[i] = long.Parse(new string(digits)) - nums[i];
        }
        Array.Sort(gains);
        for (int i = 0; i < k; i++) total += gains[gains.Length - 1 - i];
        return total;
    }
}
