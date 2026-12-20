public class Solution
{
    public long GoodTriplets(int[] nums1, int[] nums2)
    {
        int n = nums1.Length;
        var pos2 = new int[n];
        for (int i = 0; i < n; i++) pos2[nums2[i]] = i;
        var tree = new int[n + 1]; // Fenwick tree over positions in nums2
        long total = 0;
        for (int j = 0; j < n; j++)
        {
            int p = pos2[nums1[j]];
            int left = 0;
            for (int i = p; i > 0; i -= i & -i) left += tree[i];
            long right = (n - 1 - p) - (j - left);
            total += left * right;
            for (int i = p + 1; i <= n; i += i & -i) tree[i]++;
        }
        return total;
    }
}
