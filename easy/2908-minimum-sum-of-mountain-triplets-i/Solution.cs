public class Solution
{
    public int MinimumSum(int[] nums)
    {
        int n = nums.Length;
        int best = -1;
        for (int j = 1; j < n - 1; j++)
        {
            int left = int.MaxValue, right = int.MaxValue;
            for (int i = 0; i < j; i++) left = Math.Min(left, nums[i]); // smallest before the peak
            for (int k = j + 1; k < n; k++) right = Math.Min(right, nums[k]); // smallest after the peak
            if (left < nums[j] && right < nums[j])
            {
                int total = left + nums[j] + right;
                if (best == -1 || total < best) best = total;
            }
        }
        return best;
    }
}
