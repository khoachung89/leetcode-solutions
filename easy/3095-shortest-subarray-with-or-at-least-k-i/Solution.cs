public class Solution
{
    public int MinimumSubarrayLength(int[] nums, int k)
    {
        int n = nums.Length;
        int best = n + 1;
        for (int i = 0; i < n; i++)
        {
            int acc = 0;
            // OR only grows as the subarray extends, so stop at the first hit
            for (int j = i; j < Math.Min(n, i + best - 1); j++)
            {
                acc |= nums[j];
                if (acc >= k)
                {
                    best = j - i + 1;
                    break;
                }
            }
        }
        return best <= n ? best : -1;
    }
}
