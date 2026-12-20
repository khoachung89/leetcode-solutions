public class Solution
{
    public int FindKthNumber(int m, int n, int k)
    {
        if (m > n) (m, n) = (n, m); // loop over the shorter side
        int lo = 1, hi = m * n;      // m * n <= 9 * 10^8 fits in an int
        while (lo < hi)
        {
            int mid = lo + (hi - lo) / 2;
            // How many table entries are <= mid? Row i holds i, 2i, ..., n*i.
            long count = 0;
            for (int i = 1; i <= m; i++) count += Math.Min(mid / i, n);
            if (count >= k) hi = mid; // mid is big enough; the answer is mid or smaller
            else lo = mid + 1;
        }
        return lo;
    }
}
