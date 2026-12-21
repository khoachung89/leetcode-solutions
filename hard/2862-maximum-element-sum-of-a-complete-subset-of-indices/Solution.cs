public class Solution
{
    public long MaximumSum(IList<int> nums)
    {
        int n = nums.Count;
        long best = 0;
        // Every complete set is {s * j^2} for one square-free s (indices are 1-based).
        for (int s = 1; s <= n; s++)
        {
            long total = 0;
            for (long j = 1; s * j * j <= n; j++) total += nums[(int)(s * j * j) - 1];
            best = Math.Max(best, total);
        }
        return best;
    }
}
