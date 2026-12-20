public class Solution
{
    public int MinimumAverageDifference(int[] nums)
    {
        int n = nums.Length;
        long total = 0;
        foreach (int x in nums) total += x;
        long prefix = 0;
        long best = -1;
        int bestI = 0;
        for (int i = 0; i < n; i++)
        {
            prefix += nums[i];
            long left = prefix / (i + 1);
            // The right part is empty for the last index; its average counts as 0.
            long right = i < n - 1 ? (total - prefix) / (n - i - 1) : 0;
            long diff = Math.Abs(left - right);
            if (best < 0 || diff < best)
            {
                best = diff;
                bestI = i;
            }
        }
        return bestI;
    }
}
