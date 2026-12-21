public class Solution
{
    public long MinIncrease(int[] nums)
    {
        int n = nums.Length;
        long Cost(int i) => Math.Max(0L, Math.Max(nums[i - 1], nums[i + 1]) + 1L - nums[i]);
        if (n % 2 == 1)
        {
            // the only way to reach (n - 1) / 2 peaks: every odd index
            long sum = 0;
            for (int i = 1; i < n - 1; i += 2) sum += Cost(i);
            return sum;
        }
        // even n: (n - 2) / 2 peaks; odd indices up to 2t - 1, then even ones from 2t + 2
        int m = (n - 2) / 2;
        long suffix = 0;
        for (int i = 2; i < n - 1; i += 2) suffix += Cost(i); // t = 0: all even indices
        long best = suffix, prefix = 0;
        for (int t = 1; t <= m; t++)
        {
            prefix += Cost(2 * t - 1);
            suffix -= Cost(2 * t);
            best = Math.Min(best, prefix + suffix);
        }
        return best;
    }
}
