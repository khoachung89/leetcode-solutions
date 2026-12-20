public class Solution
{
    public double FindMedianSortedArrays(int[] nums1, int[] nums2)
    {
        int[] a = nums1, b = nums2;
        if (a.Length > b.Length) (a, b) = (b, a); // binary search over the shorter array
        int m = a.Length, n = b.Length;
        int half = (m + n + 1) / 2; // size of the left half
        int lo = 0, hi = m;
        while (lo <= hi)
        {
            int i = (lo + hi) / 2; // elements taken from a
            int j = half - i;      // elements taken from b
            long aLeft = i > 0 ? a[i - 1] : long.MinValue;
            long aRight = i < m ? a[i] : long.MaxValue;
            long bLeft = j > 0 ? b[j - 1] : long.MinValue;
            long bRight = j < n ? b[j] : long.MaxValue;
            if (aLeft <= bRight && bLeft <= aRight)
            {
                // Valid split: everything on the left is <= everything on the right.
                if ((m + n) % 2 == 1) return Math.Max(aLeft, bLeft);
                return (Math.Max(aLeft, bLeft) + Math.Min(aRight, bRight)) / 2.0;
            }
            if (aLeft > bRight) hi = i - 1; // took too many from a
            else lo = i + 1;                // took too few from a
        }
        return 0;
    }
}
