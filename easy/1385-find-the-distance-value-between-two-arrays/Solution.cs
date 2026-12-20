public class Solution
{
    public int FindTheDistanceValue(int[] arr1, int[] arr2, int d)
    {
        var sorted = (int[])arr2.Clone();
        Array.Sort(sorted);
        int count = 0;
        foreach (int x in arr1)
        {
            // First value of arr2 that is >= x - d; x is too close if it is also <= x + d.
            int lo = 0, hi = sorted.Length;
            while (lo < hi)
            {
                int mid = (lo + hi) / 2;
                if (sorted[mid] < x - d) lo = mid + 1;
                else hi = mid;
            }
            if (lo == sorted.Length || sorted[lo] > x + d) count++;
        }
        return count;
    }
}
