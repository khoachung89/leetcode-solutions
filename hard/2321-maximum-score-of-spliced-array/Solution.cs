public class Solution
{
    // largest sum of (b[i] - a[i]) over a subarray, or 0 for no swap (Kadane)
    private static int BestGain(int[] a, int[] b)
    {
        int best = 0, cur = 0;
        for (int i = 0; i < a.Length; i++)
        {
            cur = Math.Max(0, cur + b[i] - a[i]);
            best = Math.Max(best, cur);
        }
        return best;
    }

    public int MaximumsSplicedArray(int[] nums1, int[] nums2)
    {
        int sum1 = nums1.Sum(), sum2 = nums2.Sum();
        return Math.Max(sum1 + BestGain(nums1, nums2), sum2 + BestGain(nums2, nums1));
    }
}
