public class Solution
{
    public long MinSum(int[] nums1, int[] nums2)
    {
        // Smallest reachable sum of each array: every zero becomes 1.
        long low1 = 0, low2 = 0;
        int zeros1 = 0, zeros2 = 0;
        foreach (int x in nums1)
        {
            if (x == 0) zeros1++;
            low1 += x == 0 ? 1 : x;
        }
        foreach (int x in nums2)
        {
            if (x == 0) zeros2++;
            low2 += x == 0 ? 1 : x;
        }
        // An array without zeros has a fixed sum and cannot grow.
        if ((zeros1 == 0 && low1 < low2) || (zeros2 == 0 && low2 < low1)) return -1;
        return Math.Max(low1, low2);
    }
}
