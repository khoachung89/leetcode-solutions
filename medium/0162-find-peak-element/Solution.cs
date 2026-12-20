public class Solution
{
    public int FindPeakElement(int[] nums)
    {
        int lo = 0, hi = nums.Length - 1;
        while (lo < hi)
        {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] < nums[mid + 1]) lo = mid + 1; // uphill: a peak exists to the right
            else hi = mid; // downhill: mid or something left of it is a peak
        }
        return lo;
    }
}
