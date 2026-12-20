public class Solution
{
    public IList<int> FindClosestElements(int[] arr, int k, int x)
    {
        // Binary search the start of the length-k window, lo in [0, n - k].
        int lo = 0, hi = arr.Length - k;
        while (lo < hi)
        {
            int mid = lo + (hi - lo) / 2;
            // If arr[mid] is farther from x than arr[mid + k], the window must start right of mid.
            if ((long)x - arr[mid] > (long)arr[mid + k] - x) lo = mid + 1;
            else hi = mid;
        }
        return arr.Skip(lo).Take(k).ToList();
    }
}
