public class Solution
{
    public int MaxNonDecreasingLength(int[] nums1, int[] nums2)
    {
        // end1 / end2: longest valid run ending at i that picks nums1[i] / nums2[i]
        int end1 = 1, end2 = 1, best = 1;
        for (int i = 1; i < nums1.Length; i++)
        {
            int a = nums1[i], b = nums2[i], pa = nums1[i - 1], pb = nums2[i - 1];
            int new1 = Math.Max(pa <= a ? end1 + 1 : 1, pb <= a ? end2 + 1 : 1);
            int new2 = Math.Max(pa <= b ? end1 + 1 : 1, pb <= b ? end2 + 1 : 1);
            end1 = new1;
            end2 = new2;
            best = Math.Max(best, Math.Max(end1, end2));
        }
        return best;
    }
}
