public class Solution
{
    public int KInversePairs(int n, int k)
    {
        const long MOD = 1_000_000_007;
        // prev[j]: permutations of i - 1 numbers with exactly j inverse pairs.
        var prev = new long[k + 1];
        prev[0] = 1;
        for (int i = 2; i <= n; i++)
        {
            var cur = new long[k + 1];
            for (int j = 0; j <= k; j++)
            {
                // The new largest number adds 0..i-1 pairs:
                // cur[j] = cur[j-1] + prev[j] - prev[j-i].
                long val = prev[j] + (j > 0 ? cur[j - 1] : 0);
                if (j >= i) val -= prev[j - i];
                cur[j] = ((val % MOD) + MOD) % MOD;
            }
            prev = cur;
        }
        return (int)prev[k];
    }
}
