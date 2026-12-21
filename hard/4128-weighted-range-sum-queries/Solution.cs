public class Solution
{
    public IList<long> RangeWeightedSum(int[] nums, int[][] queries)
    {
        int n = nums.Length;
        var plain = new long[n + 1];    // Fenwick tree of nums[i]
        var weighted = new long[n + 1]; // Fenwick tree of i * nums[i]
        void Add(long[] tree, int i, long delta)
        {
            for (i++; i <= n; i += i & -i) tree[i] += delta;
        }
        long Prefix(long[] tree, int i)
        {
            long s = 0;
            for (; i > 0; i -= i & -i) s += tree[i];
            return s;
        }
        var a = (int[])nums.Clone();
        for (int i = 0; i < n; i++)
        {
            Add(plain, i, a[i]);
            Add(weighted, i, (long)i * a[i]);
        }
        var ans = new List<long>();
        foreach (var q in queries)
        {
            int x = q[1], y = q[2];
            if (q[0] == 1)
            {
                long delta = y - a[x];
                a[x] = y;
                Add(plain, x, delta);
                Add(weighted, x, x * delta);
            }
            else
            {
                long s = Prefix(plain, y + 1) - Prefix(plain, x);
                long w = Prefix(weighted, y + 1) - Prefix(weighted, x);
                // sum of (i - l + 1) * a[i] = sum of i * a[i] - (l - 1) * sum of a[i]
                ans.Add(w - (long)(x - 1) * s);
            }
        }
        return ans;
    }
}
