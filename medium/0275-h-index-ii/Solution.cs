public class Solution
{
    public int HIndex(int[] citations)
    {
        // citations is sorted ascending. Find the first index i with
        // citations[i] >= n - i; then the n - i papers from i on all qualify.
        int n = citations.Length;
        int lo = 0, hi = n;
        while (lo < hi)
        {
            int mid = lo + (hi - lo) / 2;
            if (citations[mid] >= n - mid) hi = mid;
            else lo = mid + 1;
        }
        return n - lo;
    }
}
