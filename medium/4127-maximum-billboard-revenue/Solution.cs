public class Solution
{
    public long MaxRevenue(int[] positions, int[] revenue, int gap, int boost)
    {
        int n = positions.Length;
        // First index whose position is >= x (or > x when strict).
        int LowerBound(long x, bool strict)
        {
            int lo = 0, hi = n;
            while (lo < hi)
            {
                int mid = (lo + hi) >> 1;
                if (strict ? positions[mid] <= x : positions[mid] < x) lo = mid + 1;
                else hi = mid;
            }
            return lo;
        }
        // left[i]: best normal plan using only cities 0..i-1; right[i]: only cities i..n-1.
        var left = new long[n + 1];
        for (int i = 0; i < n; i++)
        {
            int p = LowerBound((long)positions[i] - gap, true);
            left[i + 1] = Math.Max(left[i], revenue[i] + left[p]);
        }
        var right = new long[n + 1];
        for (int i = n - 1; i >= 0; i--)
        {
            int q = LowerBound((long)positions[i] + gap, false);
            right[i] = Math.Max(right[i + 1], revenue[i] + right[q]);
        }
        long best = left[n];
        for (int d = 0; d < n; d++)
        {
            int lo = LowerBound((long)positions[d] - 2L * gap, true);
            int hi = LowerBound((long)positions[d] + 2L * gap, false);
            best = Math.Max(best, (long)boost * revenue[d] + left[lo] + right[hi]);
        }
        return best;
    }
}
