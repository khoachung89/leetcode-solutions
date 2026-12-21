public class Solution
{
    // lexicographic comparison of two sorted index lists (a proper prefix is smaller)
    private static bool LexLess(int[] a, int[] b)
    {
        for (int i = 0; i < Math.Min(a.Length, b.Length); i++)
        {
            if (a[i] != b[i]) return a[i] < b[i];
        }
        return a.Length < b.Length;
    }

    // more weight wins, then the lexicographically smaller index list
    private static bool Better((long W, int[] Ids) a, (long W, int[] Ids) b) =>
        a.W > b.W || (a.W == b.W && LexLess(a.Ids, b.Ids));

    public int[] MaximumWeight(IList<IList<int>> intervals)
    {
        int n = intervals.Count;
        int[] order = Enumerable.Range(0, n).OrderBy(i => intervals[i][0]).ToArray();
        int[] starts = order.Select(i => intervals[i][0]).ToArray();
        // nxt[t]: first position (in start order) whose interval starts after interval t ends
        var nxt = new int[n];
        for (int t = 0; t < n; t++)
        {
            int end = intervals[order[t]][1];
            int lo = 0, hi = n;
            while (lo < hi)
            {
                int mid = (lo + hi) >> 1;
                if (starts[mid] <= end) lo = mid + 1;
                else hi = mid;
            }
            nxt[t] = lo;
        }
        // dp[t, c]: best choice of at most c intervals among positions t..n-1
        var dp = new (long W, int[] Ids)[n + 1, 5];
        for (int t = 0; t <= n; t++)
            for (int c = 0; c < 5; c++) dp[t, c] = (0, Array.Empty<int>());
        for (int t = n - 1; t >= 0; t--)
        {
            int idx = order[t];
            long w = intervals[idx][2];
            for (int c = 1; c <= 4; c++)
            {
                var skip = dp[t + 1, c];
                var rest = dp[nxt[t], c - 1];
                var ids = rest.Ids.Append(idx).ToArray();
                Array.Sort(ids);
                var take = (rest.W + w, ids);
                dp[t, c] = Better(take, skip) ? take : skip;
            }
        }
        return dp[0, 4].Ids;
    }
}
