public class Solution
{
    public int NonSpecialCount(int l, int r)
    {
        // special numbers (exactly two proper divisors) are the squares of primes
        int lim = (int)Math.Sqrt(r);
        while ((long)lim * lim > r) lim--;
        while ((long)(lim + 1) * (lim + 1) <= r) lim++;
        var composite = new bool[lim + 1];
        int special = 0;
        for (int p = 2; p <= lim; p++)
        {
            if (composite[p]) continue;
            if ((long)p * p >= l) special++;
            for (int q = p * p; q <= lim; q += p) composite[q] = true;
        }
        return r - l + 1 - special;
    }
}
