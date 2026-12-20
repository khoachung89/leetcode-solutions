public class Solution
{
    public int FourSumCount(int[] nums1, int[] nums2, int[] nums3, int[] nums4)
    {
        // Count every sum a + b from the first two arrays.
        // Values are at most 2^28 in absolute value, so a pair sum fits in an int.
        var pairSums = new Dictionary<int, int>();
        foreach (int a in nums1)
            foreach (int b in nums2)
            {
                pairSums.TryGetValue(a + b, out int c0);
                pairSums[a + b] = c0 + 1;
            }
        // Each c + d needs the partner sum -(c + d) from the first half.
        int total = 0;
        foreach (int c in nums3)
            foreach (int d in nums4)
                if (pairSums.TryGetValue(-(c + d), out int k)) total += k;
        return total;
    }
}
