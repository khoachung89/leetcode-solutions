using System.Numerics;

public class Solution
{
    public long PopcountDepth(long n, int k)
    {
        if (k == 0) return 1; // only x = 1 has depth 0
        // depth of every small number (a popcount is at most 64)
        var depth = new int[65];
        for (int v = 2; v <= 64; v++) depth[v] = depth[BitOperations.PopCount((uint)v)] + 1;
        var C = new long[65, 65];
        for (int i = 0; i <= 64; i++)
        {
            C[i, 0] = 1;
            for (int j = 1; j <= i; j++) C[i, j] = C[i - 1, j - 1] + C[i - 1, j];
        }
        int L = 64 - BitOperations.LeadingZeroCount((ulong)n);

        // how many x in [1, n] have exactly c set bits
        long CountWithOnes(int c)
        {
            long total = 0;
            int seen = 0;
            for (int i = L - 1; i >= 0; i--)
            {
                if (((n >> i) & 1) == 1)
                {
                    int need = c - seen; // remaining bits below position i: i
                    if (need >= 0 && need <= i) total += C[i, need];
                    seen++;
                }
            }
            if (seen == c) total += 1; // n itself
            return total;
        }

        long ans = 0;
        for (int c = 1; c <= L; c++) if (depth[c] == k - 1) ans += CountWithOnes(c);
        if (k == 1) ans -= 1; // x = 1 has popcount 1 but its own depth is 0
        return ans;
    }
}
