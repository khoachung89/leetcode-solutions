public class Solution
{
    public int MaxRotateFunction(int[] nums)
    {
        int n = nums.Length;
        long total = 0, f = 0;
        for (int i = 0; i < n; i++)
        {
            total += nums[i];
            f += (long)i * nums[i];
        }
        long best = f;
        // Rotating once adds total to F and moves the last element
        // from weight n-1 to weight 0: F(k) = F(k-1) + total - n * nums[n-k].
        for (int k = 1; k < n; k++)
        {
            f += total - (long)n * nums[n - k];
            best = Math.Max(best, f);
        }
        return (int)best;
    }
}
