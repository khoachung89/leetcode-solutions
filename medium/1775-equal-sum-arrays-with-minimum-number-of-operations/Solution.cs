public class Solution
{
    public int MinOperations(int[] nums1, int[] nums2)
    {
        if (6 * nums1.Length < nums2.Length || 6 * nums2.Length < nums1.Length) return -1;
        int s1 = nums1.Sum(), s2 = nums2.Sum();
        if (s1 > s2)
        {
            (nums1, nums2) = (nums2, nums1);
            (s1, s2) = (s2, s1);
        }
        int diff = s2 - s1;
        // gain[g] = how many single operations can close the gap by exactly g.
        var gain = new int[6];
        foreach (int x in nums1) gain[6 - x]++; // raise a small-side value to 6
        foreach (int y in nums2) gain[y - 1]++; // lower a big-side value to 1
        int ops = 0;
        for (int g = 5; g >= 1 && diff > 0; g--)
        {
            int take = Math.Min(gain[g], (diff + g - 1) / g);
            ops += take;
            diff -= take * g;
        }
        return ops;
    }
}
