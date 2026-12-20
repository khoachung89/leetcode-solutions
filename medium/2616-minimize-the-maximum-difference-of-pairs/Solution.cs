public class Solution
{
    public int MinimizeMax(int[] nums, int p)
    {
        var a = (int[])nums.Clone();
        Array.Sort(a);
        int n = a.Length;
        // Greedy: pair neighbours from the left whenever their gap fits.
        int PairsWithin(int limit)
        {
            int count = 0;
            for (int i = 1; i < n;)
            {
                if (a[i] - a[i - 1] <= limit) { count++; i += 2; }
                else i++;
            }
            return count;
        }
        int lo = 0, hi = n > 0 ? a[n - 1] - a[0] : 0;
        while (lo < hi)
        {
            int mid = lo + (hi - lo) / 2;
            if (PairsWithin(mid) >= p) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}
