public class Solution
{
    public int MaxDistance(int[] nums1, int[] nums2)
    {
        int i = 0, j = 0, best = 0;
        while (i < nums1.Length && j < nums2.Length)
        {
            if (nums1[i] > nums2[j])
            {
                i++; // nums2 only gets smaller to the right: give up on this i
            }
            else
            {
                best = Math.Max(best, j - i);
                j++; // valid pair: try to stretch it further
            }
        }
        return best;
    }
}
