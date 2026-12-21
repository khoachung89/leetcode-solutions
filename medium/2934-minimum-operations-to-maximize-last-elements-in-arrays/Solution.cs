public class Solution
{
    public int MinOperations(int[] nums1, int[] nums2)
    {
        int n = nums1.Length;
        // a, b: the final last elements of nums1 and nums2.
        int Count(int a, int b)
        {
            int ops = 0;
            for (int i = 0; i < n - 1; i++)
            {
                int x = nums1[i], y = nums2[i];
                if (x <= a && y <= b) continue; // fine as it is
                if (y <= a && x <= b) ops++; // fine only after a swap
                else return -1;
            }
            return ops;
        }
        int keep = Count(nums1[n - 1], nums2[n - 1]);
        int swap = Count(nums2[n - 1], nums1[n - 1]);
        if (keep == -1) return -1; // swapping the last pair cannot help either (same pair, mirrored)
        return Math.Min(keep, swap + 1);
    }
}
