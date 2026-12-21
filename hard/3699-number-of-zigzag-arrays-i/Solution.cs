public class Solution
{
    public int ZigZagArrays(int n, int l, int r)
    {
        const long MOD = 1_000_000_007;
        int m = r - l + 1;
        // up[v]: arrays whose last step went up and ended on value l + v.
        // By the mirror v -> m-1-v, the "went down" counts are up reversed,
        // so the next up[v] is the sum of up[w] for w >= m - v.
        var up = new long[m];
        for (int v = 0; v < m; v++) up[v] = v;
        for (int step = 0; step < n - 2; step++)
        {
            var next = new long[m];
            long tail = 0;
            for (int v = 1; v < m; v++)
            {
                tail = (tail + up[m - v]) % MOD;
                next[v] = tail;
            }
            up = next;
        }
        long total = 0;
        foreach (long x in up) total = (total + x) % MOD;
        return (int)(2 * total % MOD);
    }
}
