public class Solution
{
    private const long Mod = 1_000_000_007L;

    public int MaxTotalValue(int[] value, int[] decay, int m)
    {
        int n = value.Length;

        // how many gains are >= t (stops early once it exceeds m)
        long CountAtLeast(long t)
        {
            long c = 0;
            for (int i = 0; i < n; i++)
            {
                if (value[i] >= t)
                {
                    c += (value[i] - t) / decay[i] + 1;
                    if (c > m) return c;
                }
            }
            return c;
        }

        // (sum mod Mod, count) of all gains >= t
        (long sum, long count) SumAtLeast(long t)
        {
            long s = 0, c = 0;
            for (int i = 0; i < n; i++)
            {
                if (value[i] >= t)
                {
                    long cnt = (value[i] - t) / decay[i] + 1;
                    c += cnt;
                    // decay * (cnt - 1) < value, so every product stays below 1e18
                    long part = cnt * value[i] - (long)decay[i] * (cnt - 1) * cnt / 2;
                    s = (s + part % Mod) % Mod;
                }
            }
            return (s, c);
        }

        if (CountAtLeast(1) <= m) return (int)SumAtLeast(1).sum; // every positive gain fits
        // largest threshold t with at least m gains >= t
        long lo = 1, hi = value.Max();
        while (lo < hi)
        {
            long mid = (lo + hi + 1) / 2;
            if (CountAtLeast(mid) >= m) lo = mid;
            else hi = mid - 1;
        }
        var (s, c) = SumAtLeast(lo + 1); // everything strictly above the threshold
        return (int)((s + (m - c) % Mod * (lo % Mod)) % Mod); // fill the rest with gains equal to lo
    }
}
