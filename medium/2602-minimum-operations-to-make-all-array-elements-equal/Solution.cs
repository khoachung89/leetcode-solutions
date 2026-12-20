public class Solution
{
    public IList<long> MinOperations(int[] nums, int[] queries)
    {
        var a = (int[])nums.Clone();
        Array.Sort(a);
        int n = a.Length;
        var prefix = new long[n + 1];
        for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] + a[i];
        var result = new List<long>(queries.Length);
        foreach (int q in queries)
        {
            int lo = 0, hi = n; // first index with a[i] >= q
            while (lo < hi)
            {
                int mid = (lo + hi) / 2;
                if (a[mid] < q) lo = mid + 1;
                else hi = mid;
            }
            long left = (long)q * lo - prefix[lo];
            long right = prefix[n] - prefix[lo] - (long)q * (n - lo);
            result.Add(left + right);
        }
        return result;
    }
}
