public class Solution
{
    public int[] AdvantageCount(int[] nums1, int[] nums2)
    {
        var a = (int[])nums1.Clone();
        Array.Sort(a);
        var order = Enumerable.Range(0, nums2.Length).OrderByDescending(i => nums2[i]).ToArray();
        int lo = 0, hi = a.Length - 1;
        var res = new int[nums2.Length];
        foreach (int i in order) // strongest opponent first
        {
            if (a[hi] > nums2[i]) res[i] = a[hi--]; // our strongest wins this one
            else res[i] = a[lo++]; // nothing wins: sacrifice our weakest
        }
        return res;
    }
}
