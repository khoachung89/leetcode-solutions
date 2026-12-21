public class Solution
{
    public int AddedInteger(int[] nums1, int[] nums2)
    {
        // adding x shifts every value, so it shifts the minimum too
        return nums2.Min() - nums1.Min();
    }
}
