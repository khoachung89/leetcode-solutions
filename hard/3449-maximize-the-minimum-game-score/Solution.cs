public class Solution
{
    public long MaxScore(int[] points, int m)
    {
        int n = points.Length;
        bool Can(long low)
        {
            long moves = m, carry = 0; // carry: visits index i already got from the back-and-forth at i - 1
            for (int i = 0; i < n; i++)
            {
                long p = points[i];
                long need = (low + p - 1) / p - carry;
                if (i == n - 1 && need <= 0) break; // the last index is already covered
                need = Math.Max(need, 1); // we must step onto i to move on
                moves -= 2 * need - 1; // step in once, then need - 1 trips i -> i+1 -> i
                if (moves < 0) return false;
                carry = need - 1;
            }
            return true;
        }
        long lo = 0, hi = (long)((m + 1L) / 2) * points.Min();
        while (lo < hi)
        {
            long mid = lo + (hi - lo + 1) / 2;
            if (Can(mid)) lo = mid;
            else hi = mid - 1;
        }
        return lo;
    }
}
