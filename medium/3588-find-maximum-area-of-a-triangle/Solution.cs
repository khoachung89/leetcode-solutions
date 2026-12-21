public class Solution
{
    public long MaxArea(int[][] coords)
    {
        long ans = Math.Max(BestWithSideOn(coords, 0), BestWithSideOn(coords, 1));
        return ans > 0 ? ans : -1;
    }

    // a side lies on a line where coordinate `axis` is constant;
    // the widest such side times the farthest point from that line
    private static long BestWithSideOn(int[][] coords, int axis)
    {
        int other = 1 - axis;
        var lo = new Dictionary<int, int>();
        var hi = new Dictionary<int, int>();
        int farLo = int.MaxValue, farHi = int.MinValue;
        foreach (var p in coords)
        {
            int key = p[axis], val = p[other];
            farLo = Math.Min(farLo, key);
            farHi = Math.Max(farHi, key);
            if (!lo.TryGetValue(key, out int l) || val < l) lo[key] = val;
            if (!hi.TryGetValue(key, out int h) || val > h) hi[key] = val;
        }
        long best = 0;
        foreach (var kv in lo)
        {
            long baseLen = hi[kv.Key] - kv.Value;
            long height = Math.Max(kv.Key - farLo, farHi - kv.Key);
            best = Math.Max(best, baseLen * height);
        }
        return best;
    }
}
