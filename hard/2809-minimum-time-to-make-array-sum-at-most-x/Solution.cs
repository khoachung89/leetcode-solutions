public class Solution
{
    public int MinimumTime(IList<int> nums1, IList<int> nums2, int x)
    {
        int n = nums1.Count;
        var order = Enumerable.Range(0, n).OrderBy(i => nums2[i]).ToArray(); // slow growers first
        // dp[j] = largest total removed by resetting j chosen items, at seconds 1..j.
        var dp = new long[n + 1];
        for (int i = 1; i <= n; i++)
        {
            long a = nums1[order[i - 1]];
            long b = nums2[order[i - 1]];
            for (int j = i; j >= 1; j--)
            {
                // Among the chosen items, the j-th reset (at second j) goes to the fastest grower so far.
                dp[j] = Math.Max(dp[j], dp[j - 1] + a + b * j);
            }
        }
        long s1 = 0, s2 = 0;
        for (int i = 0; i < n; i++)
        {
            s1 += nums1[i];
            s2 += nums2[i];
        }
        for (int t = 0; t <= n; t++)
        {
            if (s1 + s2 * t - dp[t] <= x) return t;
        }
        return -1;
    }
}
