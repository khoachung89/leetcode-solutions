public class Solution
{
    public int[] NumberOfPairs(int[] nums1, int[] nums2, int[][] queries)
    {
        int n = nums2.Length;
        int size = Math.Max(1, (int)Math.Sqrt(n)); // block size ~ sqrt(n)
        int blocks = (n + size - 1) / size;
        // stored values (they can pass 2^31); the true value is arr[i] + lazy[block]
        var arr = nums2.Select(v => (long)v).ToArray();
        var lazy = new long[blocks];
        var cnt = new Dictionary<long, int>[blocks];
        for (int b = 0; b < blocks; b++) cnt[b] = new Dictionary<long, int>();
        for (int i = 0; i < n; i++)
        {
            var c = cnt[i / size];
            c[arr[i]] = c.GetValueOrDefault(arr[i]) + 1;
        }
        // at most 5 distinct values of nums1 with their multiplicity
        var need = nums1.GroupBy(a => a).Select(g => (a: (long)g.Key, w: g.Count())).ToArray();

        void AddOne(int i, long val)
        {
            var c = cnt[i / size];
            long old = arr[i];
            if (--c[old] == 0) c.Remove(old);
            arr[i] = old + val;
            c[arr[i]] = c.GetValueOrDefault(arr[i]) + 1;
        }

        var ans = new List<int>();
        foreach (var q in queries)
        {
            if (q[0] == 1)
            {
                int x = q[1], y = q[2];
                long val = q[3];
                int bx = x / size, by = y / size;
                if (bx == by)
                {
                    for (int i = x; i <= y; i++) AddOne(i, val);
                    continue;
                }
                for (int i = x; i < (bx + 1) * size; i++) AddOne(i, val); // partial left block
                for (int b = bx + 1; b < by; b++) lazy[b] += val;         // whole blocks: lazy tag
                for (int i = by * size; i <= y; i++) AddOne(i, val);      // partial right block
            }
            else
            {
                long tot = q[1];
                int total = 0;
                for (int b = 0; b < blocks; b++)
                {
                    var c = cnt[b];
                    long baseV = tot - lazy[b];
                    foreach (var (a, w) in need) // nums2[k] must equal tot - a
                        if (c.TryGetValue(baseV - a, out int found)) total += w * found;
                }
                ans.Add(total);
            }
        }
        return ans.ToArray();
    }
}
