public class Solution
{
    public long NumberOfPairs(int[] nums1, int[] nums2, int diff)
    {
        // With d[i] = nums1[i] - nums2[i] the condition becomes d[i] <= d[j] + diff for i < j.
        // Count earlier d values with a Fenwick tree over the value range.
        const int LIMIT = 20000; // |d| <= 2 * 10^4
        int size = 2 * LIMIT + 1;
        var tree = new int[size + 1];
        long pairs = 0;
        for (int j = 0; j < nums1.Length; j++)
        {
            int d = nums1[j] - nums2[j];
            // how many earlier values are <= d + diff
            int q = Math.Min(d + diff, LIMIT);
            if (q >= -LIMIT)
            {
                for (int i = q + LIMIT + 1; i > 0; i -= i & -i) pairs += tree[i];
            }
            for (int i = d + LIMIT + 1; i <= size; i += i & -i) tree[i]++;
        }
        return pairs;
    }
}
