public class Solution
{
    public int MinNumber(int[] nums1, int[] nums2)
    {
        var inFirst = new HashSet<int>(nums1);
        int best = 10;
        foreach (int d in nums2) if (inFirst.Contains(d) && d < best) best = d;
        if (best < 10) return best;
        int a = nums1.Min(), b = nums2.Min();
        return Math.Min(a, b) * 10 + Math.Max(a, b);
    }
}
