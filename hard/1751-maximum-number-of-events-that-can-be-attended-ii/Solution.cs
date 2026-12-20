public class Solution
{
    public int MaxValue(int[][] events, int k)
    {
        var ev = events.OrderBy(e => e[0]).ThenBy(e => e[1]).ToArray();
        int n = ev.Length;
        // nxt[i]: first event that starts strictly after event i ends
        var nxt = new int[n];
        for (int i = 0; i < n; i++)
        {
            int lo = i + 1, hi = n;
            while (lo < hi)
            {
                int mid = (lo + hi) / 2;
                if (ev[mid][0] > ev[i][1]) hi = mid;
                else lo = mid + 1;
            }
            nxt[i] = lo;
        }
        var prev = new long[n + 1];
        for (int j = 0; j < k; j++)
        {
            var cur = new long[n + 1];
            for (int i = n - 1; i >= 0; i--)
                cur[i] = Math.Max(cur[i + 1], ev[i][2] + prev[nxt[i]]);
            prev = cur;
        }
        return (int)prev[0];
    }
}
