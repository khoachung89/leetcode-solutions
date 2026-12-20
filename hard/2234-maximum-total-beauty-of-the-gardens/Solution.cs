public class Solution
{
    public long MaximumBeauty(int[] flowers, long newFlowers, int target, int full, int partial)
    {
        // Flowers beyond target never matter, so cap them, then sort.
        var a = flowers.Select(f => Math.Min(f, target)).ToArray();
        Array.Sort(a);
        int n = a.Length;
        if (a[0] == target) return (long)n * full; // every garden is already complete
        var prefix = new long[n + 1];
        for (int k = 0; k < n; k++) prefix[k + 1] = prefix[k] + a[k];

        // Gardens a[i..n-1] will be complete, a[0..i-1] stay incomplete.
        // Start with i = number of gardens that are not complete yet.
        int i = n;
        while (a[i - 1] == target) i--;
        long rem = newFlowers;
        long best = 0;
        while (i >= 0 && rem >= 0)
        {
            if (i == 0)
            {
                best = Math.Max(best, (long)n * full);
                break;
            }
            // Largest j <= i such that the j smallest can all be lifted to a[j-1].
            int lo = 1, hi = i;
            while (lo < hi)
            {
                int mid = (lo + hi + 1) / 2;
                if ((long)a[mid - 1] * mid - prefix[mid] <= rem) lo = mid;
                else hi = mid - 1;
            }
            int j = lo;
            long minVal = Math.Min((prefix[j] + rem) / j, target - 1);
            best = Math.Max(best, (long)(n - i) * full + minVal * partial);
            // Make garden i-1 complete as well.
            rem -= target - a[i - 1];
            i--;
        }
        return best;
    }
}
