public class Solution
{
    public int LargestPrime(int n)
    {
        if (n < 2) return 0;
        var composite = new bool[n + 1];
        for (long p = 2; p * p <= n; p++)
        {
            if (composite[p]) continue;
            for (long q = p * p; q <= n; q += p) composite[q] = true;
        }
        int best = 0;
        long total = 0;
        for (int q = 2; q <= n; q++)
        {
            if (composite[q]) continue;
            total += q; // 2 + 3 + ... + q
            if (total > n) break;
            if (!composite[total]) best = (int)total;
        }
        return best;
    }
}
