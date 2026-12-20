public class Solution
{
    public int MinimizedMaximum(int n, int[] quantities)
    {
        int lo = 1, hi = quantities.Max();
        while (lo < hi)
        {
            int mid = lo + (hi - lo) / 2;
            long stores = 0;
            foreach (int q in quantities) stores += (q + mid - 1) / mid;
            if (stores <= n) hi = mid; // mid works, try smaller
            else lo = mid + 1;
        }
        return lo;
    }
}
