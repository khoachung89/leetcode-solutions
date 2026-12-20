public class Solution
{
    public int[] Intersection(int[] nums1, int[] nums2)
    {
        var seen = new HashSet<int>(nums1);
        var ans = new List<int>();
        foreach (int x in nums2)
        {
            if (seen.Remove(x)) ans.Add(x); // Remove succeeds once per common value
        }
        return ans.ToArray();
    }
}
