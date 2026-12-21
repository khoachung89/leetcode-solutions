public class Solution
{
    public int MinimumChanges(string s, int k)
    {
        int n = s.Length;
        const int INF = int.MaxValue / 2;
        // proper divisors of every length: d < L with L % d == 0
        var divs = new List<int>[n + 1];
        for (int L = 0; L <= n; L++) divs[L] = new List<int>();
        for (int d = 1; d <= n; d++)
            for (int L = 2 * d; L <= n; L += d) divs[L].Add(d);
        // cost[i, j] = fewest changes to make s[i..j] a semi-palindrome
        var cost = new int[n, n];
        for (int i = 0; i < n; i++)
            for (int j = i + 1; j < n; j++)
            {
                int L = j - i + 1, best = INF;
                foreach (int d in divs[L])
                {
                    int m = L / d, c = 0; // m = length of each residue class
                    for (int r = 0; r < d; r++)
                        for (int t = 0; t < m / 2; t++)
                            if (s[i + r + t * d] != s[i + r + (m - 1 - t) * d]) c++;
                    best = Math.Min(best, c);
                }
                cost[i, j] = best;
            }
        // dp[p, j] = fewest changes to cut s[0..j) into p semi-palindromes
        var dp = new int[k + 1, n + 1];
        for (int p = 0; p <= k; p++)
            for (int j = 0; j <= n; j++) dp[p, j] = INF;
        dp[0, 0] = 0;
        for (int p = 1; p <= k; p++)
            for (int j = 2 * p; j <= n; j++)
            {
                int best = INF;
                for (int i = 2 * (p - 1); i < j - 1; i++)
                    best = Math.Min(best, dp[p - 1, i] + cost[i, j - 1]);
                dp[p, j] = best;
            }
        return dp[k, n];
    }
}
