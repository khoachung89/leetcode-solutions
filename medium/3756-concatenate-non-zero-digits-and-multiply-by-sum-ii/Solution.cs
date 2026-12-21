public class Solution
{
    private const long MOD = 1_000_000_007;

    public int[] SumAndMultiply(string s, int[][] queries)
    {
        int n = s.Length;
        var cnt = new int[n + 1];    // non-zero digits in s[0..i)
        var val = new long[n + 1];   // those digits concatenated, mod MOD
        var dsum = new long[n + 1];  // digit sum of s[0..i)
        var pow10 = new long[n + 1];
        pow10[0] = 1;
        for (int i = 0; i < n; i++)
        {
            int d = s[i] - '0';
            pow10[i + 1] = pow10[i] * 10 % MOD;
            dsum[i + 1] = dsum[i] + d;
            if (d != 0)
            {
                cnt[i + 1] = cnt[i] + 1;
                val[i + 1] = (val[i] * 10 + d) % MOD;
            }
            else
            {
                cnt[i + 1] = cnt[i];
                val[i + 1] = val[i];
            }
        }
        var res = new int[queries.Length];
        for (int q = 0; q < queries.Length; q++)
        {
            int l = queries[q][0], r = queries[q][1];
            int k = cnt[r + 1] - cnt[l];
            long x = ((val[r + 1] - val[l] * pow10[k]) % MOD + MOD) % MOD;
            res[q] = (int)(x * ((dsum[r + 1] - dsum[l]) % MOD) % MOD);
        }
        return res;
    }
}
