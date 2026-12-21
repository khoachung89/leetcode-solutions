public class Solution
{
    public int NumberOfStableArrays(int zero, int one, int limit)
    {
        const long MOD = 1_000_000_007;
        // end0[i, j] / end1[i, j]: valid arrays with i zeros and j ones ending in 0 / 1
        var end0 = new long[zero + 1, one + 1];
        var end1 = new long[zero + 1, one + 1];
        for (int i = 1; i <= Math.Min(zero, limit); i++) end0[i, 0] = 1;
        for (int j = 1; j <= Math.Min(one, limit); j++) end1[0, j] = 1;
        for (int i = 1; i <= zero; i++)
        {
            for (int j = 1; j <= one; j++)
            {
                // append a 0, then drop the arrays whose last limit + 1 items are all zeros
                long v = end0[i - 1, j] + end1[i - 1, j];
                if (i - limit - 1 >= 0) v -= end1[i - limit - 1, j];
                end0[i, j] = ((v % MOD) + MOD) % MOD;
                v = end0[i, j - 1] + end1[i, j - 1];
                if (j - limit - 1 >= 0) v -= end0[i, j - limit - 1];
                end1[i, j] = ((v % MOD) + MOD) % MOD;
            }
        }
        return (int)((end0[zero, one] + end1[zero, one]) % MOD);
    }
}
