public class Solution
{
    public IList<int> TwoOutOfThree(int[] nums1, int[] nums2, int[] nums3)
    {
        var mask = new Dictionary<int, int>(); // value -> bitmask of the arrays that contain it
        int[][] arrays = { nums1, nums2, nums3 };
        for (int bit = 0; bit < 3; bit++)
        {
            foreach (int v in arrays[bit])
            {
                mask.TryGetValue(v, out int m);
                mask[v] = m | (1 << bit);
            }
        }
        var result = new List<int>();
        foreach (var (v, m) in mask)
        {
            // m has at least two bits set exactly when m is not 0 and not a power of two.
            if ((m & (m - 1)) != 0) result.Add(v);
        }
        return result;
    }
}
