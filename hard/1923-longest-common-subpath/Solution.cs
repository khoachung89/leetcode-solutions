public class Solution
{
    // Two moduli below 2^26 so that the combined key h1 * M2 + h2 is unique per pair.
    private const long M1 = 67108859, M2 = 67108837;
    private const long B1 = 100003, B2 = 100019;

    private static long PowMod(long b, int e, long m)
    {
        long r = 1;
        for (int i = 0; i < e; i++) r = r * b % m;
        return r;
    }

    private static HashSet<long> WindowKeys(int[] path, int length, HashSet<long>? keep)
    {
        long p1 = PowMod(B1, length, M1), p2 = PowMod(B2, length, M2);
        long h1 = 0, h2 = 0;
        var keys = new HashSet<long>();
        for (int i = 0; i < path.Length; i++)
        {
            h1 = (h1 * B1 + path[i]) % M1;
            h2 = (h2 * B2 + path[i]) % M2;
            if (i >= length)
            {
                h1 = (h1 - path[i - length] * p1 % M1 + M1) % M1;
                h2 = (h2 - path[i - length] * p2 % M2 + M2) % M2;
            }
            if (i >= length - 1)
            {
                long key = h1 * M2 + h2;
                if (keep == null || keep.Contains(key)) keys.Add(key);
            }
        }
        return keys;
    }

    public int LongestCommonSubpath(int n, int[][] paths)
    {
        var sorted = paths.OrderBy(p => p.Length).ToArray();
        bool Common(int length)
        {
            var keys = WindowKeys(sorted[0], length, null);
            for (int i = 1; i < sorted.Length; i++)
            {
                keys = WindowKeys(sorted[i], length, keys);
                if (keys.Count == 0) return false;
            }
            return true;
        }
        int lo = 0, hi = sorted[0].Length;
        while (lo < hi)
        {
            int mid = (lo + hi + 1) / 2;
            if (Common(mid)) lo = mid;
            else hi = mid - 1;
        }
        return lo;
    }
}
