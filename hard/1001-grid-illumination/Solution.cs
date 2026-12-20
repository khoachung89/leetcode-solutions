public class Solution
{
    public int[] GridIllumination(int n, int[][] lamps, int[][] queries)
    {
        // Cells as long keys r * n + c (up to about 10^18, fits in a long).
        var on = new HashSet<long>();
        var rows = new Dictionary<long, int>();
        var cols = new Dictionary<long, int>();
        var diag = new Dictionary<long, int>(); // r - c
        var anti = new Dictionary<long, int>(); // r + c

        void Add(Dictionary<long, int> m, long k, int d) => m[k] = m.GetValueOrDefault(k) + d;
        bool Has(Dictionary<long, int> m, long k) => m.GetValueOrDefault(k) > 0;
        void Toggle(long r, long c, int d)
        {
            Add(rows, r, d);
            Add(cols, c, d);
            Add(diag, r - c, d);
            Add(anti, r + c, d);
        }

        foreach (var lamp in lamps)
        {
            long r = lamp[0], c = lamp[1];
            if (!on.Add(r * n + c)) continue;
            Toggle(r, c, 1);
        }

        var ans = new int[queries.Length];
        for (int i = 0; i < queries.Length; i++)
        {
            long r = queries[i][0], c = queries[i][1];
            bool lit = Has(rows, r) || Has(cols, c) || Has(diag, r - c) || Has(anti, r + c);
            ans[i] = lit ? 1 : 0;
            for (long rr = r - 1; rr <= r + 1; rr++)
            {
                for (long cc = c - 1; cc <= c + 1; cc++)
                {
                    if (rr < 0 || rr >= n || cc < 0 || cc >= n) continue;
                    if (on.Remove(rr * n + cc)) Toggle(rr, cc, -1);
                }
            }
        }
        return ans;
    }
}
