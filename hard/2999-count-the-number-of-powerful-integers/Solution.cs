public class Solution
{
    public long NumberOfPowerfulInt(long start, long finish, int limit, string s)
    {
        return Count(finish, limit, s) - Count(start - 1, limit, s);
    }

    // How many integers in [0, x] end with s and use only digits <= limit.
    private static long Count(long x, int limit, string s)
    {
        string t = x.ToString();
        int p = t.Length - s.Length; // digits of the free prefix
        if (p < 0) return 0;
        long res = 0;
        for (int i = 0; i < p; i++)
        {
            int d = t[i] - '0';
            if (d > limit) return res + Pow(limit + 1, p - i);
            res += d * Pow(limit + 1, p - 1 - i);
        }
        if (string.CompareOrdinal(t.Substring(p), s) >= 0) res++;
        return res;
    }

    private static long Pow(long b, int e)
    {
        long r = 1;
        while (e-- > 0) r *= b;
        return r;
    }
}
