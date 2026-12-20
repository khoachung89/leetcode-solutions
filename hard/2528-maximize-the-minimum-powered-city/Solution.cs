public class Solution
{
    public long MaxPower(int[] stations, int r, int k)
    {
        int n = stations.Length;
        var prefix = new long[n + 1];
        for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] + stations[i];
        // power[i] = stations within distance r of city i
        var power = new long[n];
        long lo = long.MaxValue;
        for (int i = 0; i < n; i++)
        {
            power[i] = prefix[Math.Min(n, i + r + 1)] - prefix[Math.Max(0, i - r)];
            lo = Math.Min(lo, power[i]);
        }
        long hi = lo + k;
        while (lo < hi)
        {
            long mid = lo + (hi - lo + 1) / 2;
            if (Can(power, r, k, mid)) lo = mid;
            else hi = mid - 1;
        }
        return lo;
    }

    private static bool Can(long[] power, int r, long k, long target)
    {
        int n = power.Length;
        var extra = new long[n + 1]; // difference array of the stations we add
        long added = 0; // added stations that reach the current city
        long left = k;
        for (int i = 0; i < n; i++)
        {
            added += extra[i];
            long need = target - power[i] - added;
            if (need > 0)
            {
                if (need > left) return false;
                left -= need;
                added += need;
                // Place them as far right as possible: at i + r, covering i .. i + 2r.
                extra[(int)Math.Min(n, (long)i + 2L * r + 1)] -= need;
            }
        }
        return true;
    }
}
