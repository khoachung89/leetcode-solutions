public class Solution
{
    public int[] FindProductsOfElements(long[][] queries)
    {
        var answer = new int[queries.Length];
        for (int q = 0; q < queries.Length; q++)
        {
            long l = queries[q][0], r = queries[q][1], m = queries[q][2];
            long e = Prefix(r + 1) - Prefix(l);
            answer[q] = (int)PowMod(e, m);
        }
        return answer;
    }

    // How many numbers in 0..x have bit b set.
    private static long OnesAtBit(long x, int b)
    {
        long half = 1L << b, period = half << 1;
        return (x + 1) / period * half + Math.Max(0, (x + 1) % period - half);
    }

    private static long BitsUpto(long x)
    {
        long total = 0;
        for (int b = 0; (1L << b) <= x; b++) total += OnesAtBit(x, b);
        return total;
    }

    private static long ExpsUpto(long x)
    {
        long total = 0;
        for (int b = 0; (1L << b) <= x; b++) total += OnesAtBit(x, b) * b;
        return total;
    }

    // Sum of the exponents of big_nums[0..k).
    private static long Prefix(long k)
    {
        if (k == 0) return 0;
        long lo = 0, hi = 1;
        while (BitsUpto(hi) <= k) hi *= 2;
        while (lo < hi)
        {
            long mid = lo + (hi - lo + 1) / 2;
            if (BitsUpto(mid) <= k) lo = mid;
            else hi = mid - 1;
        }
        long total = ExpsUpto(lo);
        long rem = k - BitsUpto(lo);
        long x = lo + 1;
        for (int b = 0; rem > 0; b++)
        {
            if (((x >> b) & 1) == 1)
            {
                total += b;
                rem--;
            }
        }
        return total;
    }

    private static long PowMod(long e, long m)
    {
        long result = 1 % m, b = 2 % m;
        while (e > 0)
        {
            if ((e & 1) == 1) result = result * b % m;
            b = b * b % m;
            e >>= 1;
        }
        return result;
    }
}
