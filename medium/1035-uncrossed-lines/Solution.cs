public class Solution
{
    public int MaxUncrossedLines(int[] nums1, int[] nums2)
    {
        // This is the longest common subsequence of the two arrays.
        // dp[j] = answer for the current prefix of nums1 and the first j items of nums2.
        var dp = new int[nums2.Length + 1];
        foreach (int a in nums1)
        {
            int diag = 0; // dp value of the previous row at column j - 1
            for (int j = 1; j <= nums2.Length; j++)
            {
                int above = dp[j];
                dp[j] = a == nums2[j - 1] ? diag + 1 : Math.Max(dp[j], dp[j - 1]);
                diag = above;
            }
        }
        return dp[nums2.Length];
    }
}
