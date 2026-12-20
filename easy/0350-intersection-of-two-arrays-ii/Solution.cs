public class Solution
{
    public int[] Intersect(int[] nums1, int[] nums2)
    {
        if (nums1.Length > nums2.Length) (nums1, nums2) = (nums2, nums1); // count the shorter array
        var count = new Dictionary<int, int>();
        foreach (int x in nums1) count[x] = count.GetValueOrDefault(x) + 1;
        var ans = new List<int>();
        foreach (int x in nums2)
        {
            if (count.TryGetValue(x, out int c) && c > 0)
            {
                ans.Add(x);
                count[x] = c - 1; // use up one copy
            }
        }
        return ans.ToArray();
    }
}
