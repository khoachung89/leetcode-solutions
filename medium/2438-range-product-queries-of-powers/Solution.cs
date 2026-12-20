public class Solution
{
    public int[] ProductQueries(int n, int[][] queries)
    {
        const int MOD = 1_000_000_007;
        // The powers are n's set bits in increasing order; keep their exponents.
        var prefix = new List<int> { 0 };
        for (int b = 0; b < 31; b++) if (((n >> b) & 1) == 1) prefix.Add(prefix[^1] + b);
        // 2^e mod p for every possible exponent sum (at most 0 + 1 + ... + 30 = 465), by doubling.
        int maxE = prefix[^1];
        var pow2 = new long[maxE + 1];
        pow2[0] = 1;
        for (int e = 1; e <= maxE; e++) pow2[e] = pow2[e - 1] * 2 % MOD;
        var ans = new int[queries.Length];
        for (int q = 0; q < queries.Length; q++)
        {
            int l = queries[q][0], r = queries[q][1];
            ans[q] = (int)pow2[prefix[r + 1] - prefix[l]];
        }
        return ans;
    }
}
