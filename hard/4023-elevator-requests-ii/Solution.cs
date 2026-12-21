public class Solution
{
    public long ElevatorRequests(int n, int start, int[] requests)
    {
        // The served floors always form an interval around start: interval DP on a line.
        var wanted = new HashSet<int>(requests);
        var points = new SortedSet<int>(requests) { start }.ToArray();
        int m = points.Length;
        var pre = new int[m + 1];
        for (int i = 0; i < m; i++) pre[i + 1] = pre[i] + (wanted.Contains(points[i]) ? 1 : 0);
        int total = pre[m];
        int si = Array.IndexOf(points, start);
        const long INF = long.MaxValue;
        // left[l] / right[l]: best cost with points[l .. l+len-1] served, standing at its left /
        // right end. Each second costs the number of requests still waiting.
        var left = Enumerable.Repeat(INF, m).ToArray();
        var right = Enumerable.Repeat(INF, m).ToArray();
        left[si] = right[si] = 0;
        for (int len = 1; len < m; len++)
        {
            var newLeft = Enumerable.Repeat(INF, m).ToArray();
            var newRight = Enumerable.Repeat(INF, m).ToArray();
            for (int l = Math.Max(0, si - len + 1); l <= Math.Min(si, m - len); l++)
            {
                int r = l + len - 1;
                long waiting = total - (pre[r + 1] - pre[l]);
                for (int side = 0; side < 2; side++)
                {
                    long pos = side == 0 ? points[l] : points[r];
                    long cost = side == 0 ? left[l] : right[l];
                    if (cost == INF) continue;
                    if (l > 0) newLeft[l - 1] = Math.Min(newLeft[l - 1], cost + (pos - points[l - 1]) * waiting);
                    if (r + 1 < m) newRight[l] = Math.Min(newRight[l], cost + (points[r + 1] - pos) * waiting);
                }
            }
            left = newLeft;
            right = newRight;
        }
        return Math.Min(left[0], right[0]);
    }
}
