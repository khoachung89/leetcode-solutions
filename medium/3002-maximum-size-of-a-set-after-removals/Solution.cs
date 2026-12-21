public class Solution
{
    public int MaximumSetSize(int[] nums1, int[] nums2)
    {
        int half = nums1.Length / 2;
        var s1 = new HashSet<int>(nums1);
        var s2 = new HashSet<int>(nums2);
        int common = s1.Count(s2.Contains);
        int only1 = Math.Min(s1.Count - common, half); // values only nums1 can contribute
        int only2 = Math.Min(s2.Count - common, half); // values only nums2 can contribute
        // the shared values fill whatever room is left
        return Math.Min(only1 + only2 + common, 2 * half);
    }
}
