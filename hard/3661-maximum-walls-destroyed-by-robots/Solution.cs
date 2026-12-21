public class Solution
{
    public int MaxWalls(int[] robots, int[] distance, int[] walls)
    {
        int n = robots.Length;
        var order = Enumerable.Range(0, n).OrderBy(i => robots[i]).ToArray();
        var pos = order.Select(i => (long)robots[i]).ToArray();
        var dist = order.Select(i => (long)distance[i]).ToArray();
        var ws = walls.Select(w => (long)w).ToArray();
        Array.Sort(ws);

        int LowerBound(long x)
        {
            int lo = 0, hi = ws.Length;
            while (lo < hi)
            {
                int mid = (lo + hi) >> 1;
                if (ws[mid] < x) lo = mid + 1;
                else hi = mid;
            }
            return lo;
        }
        int Count(long lo, long hi) => lo > hi ? 0 : LowerBound(hi + 1) - LowerBound(lo);

        // walls standing on a robot are always destroyed
        int onRobot = 0;
        foreach (var p in pos) onRobot += Count(p, p);
        // shot ranges that leave the robot, cut at the neighbouring robots
        var left = new (long lo, long hi)[n];
        var right = new (long lo, long hi)[n];
        for (int i = 0; i < n; i++)
        {
            long loBound = i > 0 ? pos[i - 1] + 1 : long.MinValue / 4;
            long hiBound = i < n - 1 ? pos[i + 1] - 1 : long.MaxValue / 4;
            left[i] = (Math.Max(pos[i] - dist[i], loBound), pos[i] - 1);
            right[i] = (pos[i] + 1, Math.Min(pos[i] + dist[i], hiBound));
        }

        // fl / fr: best walls in the gaps left of robot i when it shoots left / right
        int fl = Count(left[0].lo, left[0].hi), fr = 0;
        for (int i = 1; i < n; i++)
        {
            var (rLo, rHi) = right[i - 1];
            var (lLo, lHi) = left[i];
            int both = Count(rLo, rHi) + Count(lLo, lHi) - Count(Math.Max(rLo, lLo), Math.Min(rHi, lHi));
            int nl = Math.Max(fl + Count(lLo, lHi), fr + both);
            int nr = Math.Max(fl, fr + Count(rLo, rHi));
            fl = nl;
            fr = nr;
        }
        return Math.Max(fl, fr + Count(right[n - 1].lo, right[n - 1].hi)) + onRobot;
    }
}
