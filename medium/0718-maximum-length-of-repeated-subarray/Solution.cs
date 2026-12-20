public class Solution
{
    public int FindLength(int[] nums1, int[] nums2)
    {
        int m = nums2.Length, best = 0;
        // dp[j]: length of the longest common run ending at the current nums1[i] and at nums2[j - 1]
        var dp = new int[m + 1];
        foreach (int a in nums1)
        {
            // right to left, so dp[j - 1] still holds the previous row's value
            for (int j = m; j > 0; j--)
            {
                if (a == nums2[j - 1])
                {
                    dp[j] = dp[j - 1] + 1; // extend the run that ended one step earlier in both
                    if (dp[j] > best) best = dp[j];
                }
                else dp[j] = 0; // a mismatch breaks the run
            }
        }
        return best;
    }
}
