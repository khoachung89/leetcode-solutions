public class Solution
{
    public int FindKthPositive(int[] arr, int k)
    {
        // Before index i, arr[i] - (i + 1) positive numbers are missing.
        int lo = 0, hi = arr.Length;
        while (lo < hi)
        {
            int mid = (lo + hi) / 2;
            if (arr[mid] - mid - 1 < k) lo = mid + 1;
            else hi = mid;
        }
        // lo elements of arr lie below the answer, so it is k + lo.
        return lo + k;
    }
}
