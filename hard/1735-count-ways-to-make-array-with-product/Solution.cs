public class Solution
{
    private const int Mod = 1_000_000_007;
    private const int MaxExp = 13; // 2^13 = 8192 <= 10^4 < 2^14

    public int[] WaysToFillArray(int[][] queries)
    {
        int maxN = queries.Max(q => q[0]);
        int rows = maxN + MaxExp; // need C(n - 1 + e, e) with e <= MaxExp
        // Pascal's triangle, only the first MaxExp + 1 columns
        var comb = new int[rows, MaxExp + 1];
        for (int i = 0; i < rows; i++)
        {
            comb[i, 0] = 1;
            for (int j = 1; j <= Math.Min(i, MaxExp); j++)
            {
                comb[i, j] = (comb[i - 1, j - 1] + comb[i - 1, j]) % Mod;
            }
        }

        var answer = new int[queries.Length];
        for (int q = 0; q < queries.Length; q++)
        {
            int n = queries[q][0], k = queries[q][1];
            long ways = 1;
            for (int p = 2; p * p <= k; p++)
            {
                int e = 0;
                while (k % p == 0)
                {
                    k /= p;
                    e++;
                }
                // stars and bars: spread e copies of p over n slots
                if (e > 0) ways = ways * comb[n - 1 + e, e] % Mod;
            }
            if (k > 1) ways = ways * n % Mod; // one leftover prime with exponent 1
            answer[q] = (int)ways;
        }
        return answer;
    }
}
