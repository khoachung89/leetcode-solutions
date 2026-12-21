public class Solution
{
    public long MinOperations(int[] nums, int x, int k)
    {
        int n = nums.Length;
        int[] vals = nums.Distinct().OrderBy(v => v).ToArray();
        var rank = new Dictionary<int, int>();
        for (int i = 0; i < vals.Length; i++) rank[vals[i]] = i + 1;
        int size = vals.Length;
        var cnt = new int[size + 1];  // Fenwick tree of counts
        var sm = new long[size + 1];  // Fenwick tree of sums

        void Update(int i, int c, long v)
        {
            for (; i <= size; i += i & -i) { cnt[i] += c; sm[i] += v; }
        }
        (int, long) Prefix(int i)
        {
            int c = 0; long s = 0;
            for (; i > 0; i -= i & -i) { c += cnt[i]; s += sm[i]; }
            return (c, s);
        }
        int top = 1;
        while (top * 2 <= size) top *= 2;
        int Kth(int need)
        {
            // smallest rank whose prefix count reaches need
            int pos = 0;
            for (int step = top; step > 0; step >>= 1)
            {
                if (pos + step <= size && cnt[pos + step] < need)
                {
                    pos += step;
                    need -= cnt[pos];
                }
            }
            return pos + 1;
        }

        // cost[i]: operations to make nums[i .. i + x - 1] equal (to its median)
        var cost = new long[n - x + 1];
        long total = 0;
        int half = (x + 1) / 2;
        for (int i = 0; i < n; i++)
        {
            Update(rank[nums[i]], 1, nums[i]);
            total += nums[i];
            if (i >= x)
            {
                int old = nums[i - x];
                Update(rank[old], -1, -old);
                total -= old;
            }
            if (i >= x - 1)
            {
                int r = Kth(half);
                long med = vals[r - 1];
                var (c1, s1) = Prefix(r);
                cost[i - x + 1] = med * c1 - s1 + (total - s1) - med * (x - c1);
            }
        }

        // prev[i]: best cost of the previous number of windows inside the first i elements
        const long INF = long.MaxValue / 4;
        var prev = new long[n + 1];
        for (int j = 0; j < k; j++)
        {
            var cur = new long[n + 1];
            Array.Fill(cur, INF);
            for (int i = x; i <= n; i++)
                cur[i] = Math.Min(cur[i - 1], prev[i - x] + cost[i - x]);
            prev = cur;
        }
        return prev[n];
    }
}
