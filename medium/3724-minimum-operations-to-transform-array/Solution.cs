public class Solution
{
    public long MinOperations(int[] nums1, int[] nums2)
    {
        long target = nums2[nums2.Length - 1];
        long total = 1; // the single append
        long extra = long.MaxValue;
        for (int i = 0; i < nums1.Length; i++)
        {
            long a = nums1[i], b = nums2[i];
            total += Math.Abs(a - b);
            if (Math.Min(a, b) <= target && target <= Math.Max(a, b)) extra = 0;
            else extra = Math.Min(extra, Math.Min(Math.Abs(a - target), Math.Abs(b - target)));
        }
        return total + extra;
    }
}
