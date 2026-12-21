public class Solution
{
    public int MaximumWidth(int[] planks)
    {
        // For a height H, single planks of height H count once each, and the remaining
        // planks pair up by value: v with H - v gives min(cnt[v], cnt[H - v]) pairs
        // (cnt[v] / 2 when v == H - v). These pair groups never share a value, so
        // summing them over all value pairs (u <= v) per sum H gives the best for H.
        var cnt = new Dictionary<long, int>();
        foreach (int p in planks) cnt[p] = cnt.GetValueOrDefault(p) + 1;
        var vals = cnt.Keys.OrderBy(x => x).ToArray();
        var pairs = new Dictionary<long, int>();
        for (int a = 0; a < vals.Length; a++)
        {
            long u = vals[a];
            int cu = cnt[u];
            pairs[2 * u] = pairs.GetValueOrDefault(2 * u) + cu / 2;
            for (int b = a + 1; b < vals.Length; b++)
            {
                long v = vals[b];
                pairs[u + v] = pairs.GetValueOrDefault(u + v) + Math.Min(cu, cnt[v]);
            }
        }
        int best = cnt.Values.Max();
        foreach (var kv in pairs)
        {
            best = Math.Max(best, kv.Value + cnt.GetValueOrDefault(kv.Key));
        }
        return best;
    }
}
