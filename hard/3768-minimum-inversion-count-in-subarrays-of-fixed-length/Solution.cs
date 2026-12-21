public class Solution
{
    public long MinInversionCount(int[] nums, int k)
    {
        // compress values to ranks 1..m for a Fenwick tree
        var sorted = nums.Distinct().OrderBy(v => v).ToArray();
        var rank = new Dictionary<int, int>();
        for (int i = 0; i < sorted.Length; i++) rank[sorted[i]] = i + 1;
        int m = sorted.Length;
        var a = nums.Select(v => rank[v]).ToArray();
        var tree = new int[m + 1];
        void Update(int i, int delta) { for (; i <= m; i += i & -i) tree[i] += delta; }
        int Query(int i) { int s = 0; for (; i > 0; i -= i & -i) s += tree[i]; return s; }

        long inv = 0;
        for (int j = 0; j < k; j++)
        {
            inv += j - Query(a[j]); // earlier values greater than a[j]
            Update(a[j], 1);
        }
        long best = inv;
        for (int j = k; j < a.Length; j++)
        {
            int outV = a[j - k];
            Update(outV, -1);
            inv -= Query(outV - 1); // pairs (out, smaller later value) disappear
            inv += k - 1 - Query(a[j]); // pairs (greater earlier value, new value) appear
            Update(a[j], 1);
            best = Math.Min(best, inv);
        }
        return best;
    }
}
