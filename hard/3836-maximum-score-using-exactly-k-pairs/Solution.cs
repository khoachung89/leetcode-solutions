public class Solution
{
    public long MaxScore(int[] nums1, int[] nums2, int k)
    {
        int n = nums1.Length, m = nums2.Length;
        const long NEG = long.MinValue;
        // prev[i, j]: best score with t-1 pairs among nums1[..i] and nums2[..j]
        var prev = new long[n + 1, m + 1];
        for (int t = 0; t < k; t++)
        {
            var cur = new long[n + 1, m + 1];
            for (int j = 0; j <= m; j++) cur[0, j] = NEG;
            for (int i = 1; i <= n; i++)
            {
                cur[i, 0] = NEG;
                long a = nums1[i - 1];
                for (int j = 1; j <= m; j++)
                {
                    long best = Math.Max(cur[i - 1, j], cur[i, j - 1]);
                    if (prev[i - 1, j - 1] != NEG) best = Math.Max(best, prev[i - 1, j - 1] + a * nums2[j - 1]);
                    cur[i, j] = best;
                }
            }
            prev = cur;
        }
        return prev[n, m];
    }
}
