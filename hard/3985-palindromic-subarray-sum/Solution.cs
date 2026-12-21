public class Solution
{
    public long GetSum(int[] nums)
    {
        // Values are positive, so around each center the longest palindrome has the largest sum.
        // Manacher on the array with a separator (-1, never a value) between elements.
        int m = 2 * nums.Length + 1;
        var t = new int[m];
        for (int i = 0; i < m; i++) t[i] = i % 2 == 1 ? nums[i / 2] : -1;
        var radius = new int[m];
        int center = 0, right = 0;
        for (int i = 0; i < m; i++)
        {
            if (i < right) radius[i] = Math.Min(right - i, radius[2 * center - i]);
            while (i - radius[i] - 1 >= 0 && i + radius[i] + 1 < m && t[i - radius[i] - 1] == t[i + radius[i] + 1])
                radius[i]++;
            if (i + radius[i] > right)
            {
                center = i;
                right = i + radius[i];
            }
        }
        var prefix = new long[nums.Length + 1];
        for (int i = 0; i < nums.Length; i++) prefix[i + 1] = prefix[i] + nums[i];
        long best = 0;
        for (int i = 0; i < m; i++)
        {
            // t[i - r .. i + r] covers original elements (i - r) / 2 .. (i + r) / 2 - 1.
            int lo = (i - radius[i]) / 2, hi = (i + radius[i]) / 2;
            best = Math.Max(best, prefix[hi] - prefix[lo]);
        }
        return best;
    }
}
