public class Solution
{
    private const long Mod = 1_000_000_007;

    public int SumOfPowers(int[] nums, int k)
    {
        var a = (int[])nums.Clone();
        Array.Sort(a);
        int n = a.Length;

        // number of k-subsequences whose neighbouring gaps (in sorted order) are all >= d
        long AtLeast(long d)
        {
            // pre[j, p] = number of valid j-element chains ending at an index < p
            var pre = new long[k + 1, n + 1];
            long total = 0;
            int ptr = 0; // indexes < ptr satisfy a[i] - a[q] >= d
            for (int i = 0; i < n; i++)
            {
                while (ptr < i && (long)a[i] - a[ptr] >= d) ptr++;
                for (int j = 1; j <= k; j++)
                {
                    long ways = j == 1 ? 1 : pre[j - 1, ptr];
                    pre[j, i + 1] = (pre[j, i] + ways) % Mod;
                    if (j == k) total = (total + ways) % Mod;
                }
            }
            return total;
        }

        var set = new HashSet<long>();
        for (int i = 0; i < n; i++)
            for (int j = i + 1; j < n; j++)
                set.Add((long)a[j] - a[i]);
        var diffs = set.ToList();
        diffs.Sort();
        long ans = 0, nxt = 0; // nxt = AtLeast of the next larger gap
        for (int t = diffs.Count - 1; t >= 0; t--)
        {
            long d = diffs[t];
            long cur = AtLeast(d);
            // subsequences whose minimum gap is exactly d
            long exact = ((cur - nxt) % Mod + Mod) % Mod;
            ans = (ans + d % Mod * exact) % Mod;
            nxt = cur;
        }
        return (int)ans;
    }
}
