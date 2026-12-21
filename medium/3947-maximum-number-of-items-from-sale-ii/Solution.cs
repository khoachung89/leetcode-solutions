public class Solution
{
    public int MaximumSaleItems(int[][] items, int budget)
    {
        int maxF = items.Max(x => x[0]);
        long m = items.Min(x => (long)x[1]); // a plain copy (worth 1) is best bought at this price
        var cnt = new int[maxF + 1];
        foreach (var it in items) cnt[it[0]]++;
        // the first d_i copies of item i are "double" (worth 2); a double costing >= 2m
        // is never better than two plain copies, so keep only the cheaper ones
        var groups = new List<(long p, long d)>();
        foreach (var it in items)
        {
            long d = -1;
            for (int x = it[0]; x <= maxF; x += it[0]) d += cnt[x];
            if (d > 0 && it[1] < 2 * m) groups.Add((it[1], d));
        }
        groups.Sort((a, b) => a.p.CompareTo(b.p));
        // take the cheapest doubles while they fit
        long rem = budget, doubles = 0;
        bool allTaken = true;
        foreach (var (p, d) in groups)
        {
            long t = Math.Min(d, rem / p);
            doubles += t;
            rem -= t * p;
            if (t < d) { allTaken = false; break; }
        }
        if (allTaken) return (int)(2 * doubles + rem / m); // fill up with plain copies
        return (int)(2 * doubles + (rem >= m ? 1 : 0)); // budget ran out inside the doubles
    }
}
