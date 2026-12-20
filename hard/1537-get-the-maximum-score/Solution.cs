public class Solution
{
    public int MaxSum(int[] nums1, int[] nums2)
    {
        const long MOD = 1_000_000_007;
        int n = nums1.Length, m = nums2.Length, i = 0, j = 0;
        long sum1 = 0, sum2 = 0; // best path sums since the last common value
        while (i < n || j < m)
        {
            if (j == m || (i < n && nums1[i] < nums2[j]))
            {
                sum1 += nums1[i++];
            }
            else if (i == n || nums1[i] > nums2[j])
            {
                sum2 += nums2[j++];
            }
            else
            {
                // Common value: both paths meet here, keep the better one.
                long best = Math.Max(sum1, sum2) + nums1[i];
                sum1 = sum2 = best;
                i++;
                j++;
            }
        }
        // Compare exact sums, take the modulo only at the end.
        return (int)(Math.Max(sum1, sum2) % MOD);
    }
}
