public class Solution
{
    public int MinSwaps(int[] nums)
    {
        int n = nums.Length;
        int k = 0;
        foreach (int x in nums) k += x;
        if (k == 0) return 0;
        int ones = 0;
        for (int i = 0; i < k; i++) ones += nums[i];
        int best = ones;
        for (int start = 1; start < n; start++)
        {
            ones += nums[(start + k - 1) % n] - nums[start - 1];
            best = Math.Max(best, ones);
        }
        return k - best;
    }
}
