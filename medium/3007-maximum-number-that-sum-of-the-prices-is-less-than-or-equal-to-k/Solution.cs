public class Solution
{
    public long FindMaximumNumber(long k, int x)
    {
        // total price of 1..n, counted bit position by bit position
        bool Fits(long n)
        {
            long total = 0;
            for (int b = x - 1; (1L << b) <= n; b += x)
            {
                long half = 1L << b, block = half << 1;
                total += (n + 1) / block * half + Math.Max(0, (n + 1) % block - half);
                if (total > k) return false;
            }
            return true;
        }

        // every number from 2^(x-1) on has a set bit at position x about half the time,
        // so the answer is below 2k + 2^x
        long lo = 0, hi = 2 * k + (1L << x);
        while (lo < hi)
        {
            long mid = lo + (hi - lo + 1) / 2;
            if (Fits(mid)) lo = mid;
            else hi = mid - 1;
        }
        return lo;
    }
}
