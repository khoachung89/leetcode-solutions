public class Solution
{
    public int PeakIndexInMountainArray(int[] arr)
    {
        int lo = 0, hi = arr.Length - 1;
        // invariant: the peak lies in [lo, hi]
        while (lo < hi)
        {
            int mid = lo + (hi - lo) / 2;
            if (arr[mid] < arr[mid + 1]) lo = mid + 1; // still climbing: the peak is to the right
            else hi = mid; // descending (or at the peak): the peak is mid or to the left
        }
        return lo;
    }
}
