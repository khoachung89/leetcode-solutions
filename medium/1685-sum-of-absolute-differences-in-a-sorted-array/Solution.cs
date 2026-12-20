public class Solution
{
    public int[] GetSumAbsoluteDifferences(int[] nums)
    {
        int n = nums.Length;
        long total = 0;
        foreach (int x in nums) total += x;
        long left = 0; // sum of nums[0..i-1]
        var res = new int[n];
        for (int i = 0; i < n; i++)
        {
            long x = nums[i];
            long right = total - left - x; // sum of nums[i+1..n-1]
            res[i] = (int)(x * i - left + right - x * (n - 1 - i));
            left += x;
        }
        return res;
    }
}
