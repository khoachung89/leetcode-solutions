public class Solution
{
    public int MinWastedSpace(int[] packages, int[][] boxes)
    {
        const long MOD = 1_000_000_007;
        Array.Sort(packages);
        int n = packages.Length;
        long totalPackages = 0;
        foreach (int p in packages) totalPackages += p;
        long best = -1;
        foreach (int[] supplier in boxes)
        {
            Array.Sort(supplier);
            if (supplier[supplier.Length - 1] < packages[n - 1]) continue;
            long space = 0;
            int start = 0;
            foreach (int b in supplier)
            {
                int end = Upper(packages, b, start);
                space += (long)(end - start) * b;
                start = end;
                if (start == n) break;
            }
            if (best == -1 || space < best) best = space;
        }
        return best == -1 ? -1 : (int)((best - totalPackages) % MOD);
    }

    // first index in [lo, n) with a[i] > x
    private static int Upper(int[] a, int x, int lo)
    {
        int hi = a.Length;
        while (lo < hi)
        {
            int mid = (lo + hi) >> 1;
            if (a[mid] <= x) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
}
