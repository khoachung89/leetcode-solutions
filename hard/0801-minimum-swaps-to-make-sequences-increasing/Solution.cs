public class Solution
{
    public int MinSwap(int[] nums1, int[] nums2)
    {
        // keep / swap: fewest swaps so far when position i-1 is left alone / swapped
        int keep = 0, swap = 1;
        for (int i = 1; i < nums1.Length; i++)
        {
            int nkeep = int.MaxValue, nswap = int.MaxValue;
            if (nums1[i - 1] < nums1[i] && nums2[i - 1] < nums2[i])
            {
                // same choice at i as at i-1 keeps both arrays increasing
                nkeep = Math.Min(nkeep, keep);
                nswap = Math.Min(nswap, swap + 1);
            }
            if (nums1[i - 1] < nums2[i] && nums2[i - 1] < nums1[i])
            {
                // opposite choice at i and i-1 also works
                nkeep = Math.Min(nkeep, swap);
                nswap = Math.Min(nswap, keep + 1);
            }
            keep = nkeep;
            swap = nswap;
        }
        return Math.Min(keep, swap);
    }
}
