public class Solution
{
    public long[] FindXSum(int[] nums, int k, int x)
    {
        int n = nums.Length;
        var distinct = nums.Distinct().OrderBy(v => v).ToArray();
        var rank = new Dictionary<int, int>();
        for (int r = 0; r < distinct.Length; r++) rank[distinct[r]] = r;
        long m = distinct.Length;
        // Bigger key = higher priority: more frequent, then larger value.
        long Key(long f, int v) => f * m + rank[v];

        // Pass 1: collect every (frequency, value) pair that will ever be present.
        var freq = new Dictionary<int, int>();
        var keys = new HashSet<long>();
        void Bump(int v, int d)
        {
            int f = freq.GetValueOrDefault(v) + d;
            freq[v] = f;
            if (f > 0) keys.Add(Key(f, v));
        }
        for (int i = 0; i < n; i++)
        {
            Bump(nums[i], 1);
            if (i >= k) Bump(nums[i - k], -1);
        }
        var order = keys.OrderByDescending(kk => kk).ToArray(); // position 1 = highest priority
        var pos = new Dictionary<long, int>();
        for (int i = 0; i < order.Length; i++) pos[order[i]] = i + 1;
        int size = order.Length;
        var cnt = new int[size + 1];
        var sm = new long[size + 1];
        void Update(int p, int dc, long ds)
        {
            for (; p <= size; p += p & -p)
            {
                cnt[p] += dc;
                sm[p] += ds;
            }
        }
        long PrefixSum(int p)
        {
            long s = 0;
            for (; p > 0; p -= p & -p) s += sm[p];
            return s;
        }
        int log = 0;
        while ((1 << (log + 1)) <= size) log++;
        long TopSum()
        {
            // Fenwick descent: the longest prefix of positions holding fewer than x pairs.
            int p = 0, c = 0;
            for (int b = log; b >= 0; b--)
            {
                int q = p + (1 << b);
                if (q <= size && c + cnt[q] < x)
                {
                    p = q;
                    c += cnt[q];
                }
            }
            // Position p + 1 holds the x-th pair (or the window has fewer than x values).
            return PrefixSum(Math.Min(p + 1, size));
        }

        // Pass 2: slide the window again, now keeping the Fenwick tree in sync.
        freq.Clear();
        void Change(int v, int d)
        {
            int f = freq.GetValueOrDefault(v);
            if (f > 0) Update(pos[Key(f, v)], -1, -(long)f * v);
            f += d;
            freq[v] = f;
            if (f > 0) Update(pos[Key(f, v)], 1, (long)f * v);
        }
        var res = new long[n - k + 1];
        for (int i = 0; i < n; i++)
        {
            Change(nums[i], 1);
            if (i >= k) Change(nums[i - k], -1);
            if (i >= k - 1) res[i - k + 1] = TopSum();
        }
        return res;
    }
}
