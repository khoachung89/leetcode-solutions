public class Solution
{
    public int[] FindIntersectionValues(int[] nums1, int[] nums2)
    {
        var s1 = new HashSet<int>(nums1);
        var s2 = new HashSet<int>(nums2);
        int a = 0, b = 0;
        foreach (int x in nums1) if (s2.Contains(x)) a++;
        foreach (int x in nums2) if (s1.Contains(x)) b++;
        return new[] { a, b };
    }
}
