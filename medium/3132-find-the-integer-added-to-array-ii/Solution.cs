public class Solution
{
    public int MinimumAddedInteger(int[] nums1, int[] nums2)
    {
        var a = (int[])nums1.Clone();
        var b = (int[])nums2.Clone();
        Array.Sort(a);
        Array.Sort(b);
        // the smallest kept value of a is a[0], a[1] or a[2]; a larger one gives a smaller x
        foreach (int start in new[] { 2, 1, 0 })
        {
            int x = b[0] - a[start];
            int j = 0; // matched prefix of b
            foreach (int v in a)
                if (j < b.Length && v + x == b[j]) j++;
            if (j == b.Length) return x; // b - x is a subsequence of a: at most two items skipped
        }
        return b[0] - a[0];
    }
}
