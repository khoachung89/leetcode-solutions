public class Solution
{
    public long MinOperations(int[] nums1, int[] nums2, int k)
    {
        int n = nums1.Length;
        if (k == 0)
        {
            for (int i = 0; i < n; i++) if (nums1[i] != nums2[i]) return -1;
            return 0;
        }
        long up = 0, down = 0; // total amount to add / to remove
        for (int i = 0; i < n; i++)
        {
            long d = (long)nums1[i] - nums2[i];
            if (d % k != 0) return -1;
            if (d > 0) down += d;
            else up -= d;
        }
        // every operation moves k from one index to another
        return up == down ? down / k : -1;
    }
}
