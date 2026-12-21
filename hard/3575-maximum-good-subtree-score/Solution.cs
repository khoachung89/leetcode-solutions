public class Solution
{
    private const int Full = 1023; // one bit per decimal digit
    private const long Mod = 1_000_000_007;

    public int GoodSubtreeSum(int[] vals, int[] par)
    {
        int n = vals.Length;
        var children = new List<int>[n];
        for (int i = 0; i < n; i++) children[i] = new List<int>();
        for (int i = 1; i < n; i++) children[par[i]].Add(i);
        var order = new List<int> { 0 }; // BFS order: every parent comes before its children
        for (int h = 0; h < order.Count; h++) order.AddRange(children[order[h]]);

        var dp = new long[n][];
        long total = 0;
        for (int h = n - 1; h >= 0; h--)
        {
            int u = order[h];
            var cur = new long[Full + 1];
            Array.Fill(cur, -1L);
            cur[0] = 0;
            int m = DigitMask(vals[u]);
            if (m > 0) cur[m] = vals[u];
            foreach (int v in children[u])
            {
                cur = Merge(cur, dp[v]);
                dp[v] = null!;
            }
            dp[u] = cur;
            total += cur.Max();
        }
        return (int)(total % Mod);
    }

    private static int DigitMask(int v)
    {
        int mask = 0;
        while (v > 0)
        {
            int bit = 1 << (v % 10);
            if ((mask & bit) != 0) return -1; // a digit repeats inside the number itself
            mask |= bit;
            v /= 10;
        }
        return mask;
    }

    private static long[] Merge(long[] a, long[] b)
    {
        // best[m] = largest sum whose digits are exactly m (-1 = impossible)
        if (a.Count(x => x >= 0) > b.Count(x => x >= 0)) (a, b) = (b, a);
        var res = (long[])b.Clone();
        for (int m1 = 0; m1 <= Full; m1++)
        {
            if (a[m1] < 0) continue;
            int comp = Full ^ m1;
            for (int s = comp; ; s = (s - 1) & comp)
            {
                // every s that shares no digit with m1
                if (b[s] >= 0 && a[m1] + b[s] > res[m1 | s]) res[m1 | s] = a[m1] + b[s];
                if (s == 0) break;
            }
        }
        return res;
    }
}
