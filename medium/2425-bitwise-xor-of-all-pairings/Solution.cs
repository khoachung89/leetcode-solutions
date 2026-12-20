public class Solution
{
    public int XorAllNums(int[] nums1, int[] nums2)
    {
        // Each nums1[i] appears nums2.Length times, each nums2[j] nums1.Length times;
        // an even count cancels out under XOR.
        int result = 0;
        if (nums2.Length % 2 == 1) foreach (int x in nums1) result ^= x;
        if (nums1.Length % 2 == 1) foreach (int y in nums2) result ^= y;
        return result;
    }
}
