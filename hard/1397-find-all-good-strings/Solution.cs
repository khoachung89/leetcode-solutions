public class Solution
{
    private const int MOD = 1_000_000_007;

    public int FindGoodStrings(int n, string s1, string s2, string evil)
    {
        int m = evil.Length;
        // KMP prefix function of evil.
        var pi = new int[m];
        for (int i = 1, k = 0; i < m; i++)
        {
            while (k > 0 && evil[i] != evil[k]) k = pi[k - 1];
            if (evil[i] == evil[k]) k++;
            pi[i] = k;
        }
        // nxt[j, c]: matched length of evil after reading letter c with j letters matched.
        var nxt = new int[m, 26];
        for (int j = 0; j < m; j++)
        {
            for (int c = 0; c < 26; c++)
            {
                char ch = (char)('a' + c);
                int k = j;
                while (k > 0 && evil[k] != ch) k = pi[k - 1];
                nxt[j, c] = evil[k] == ch ? k + 1 : 0;
            }
        }

        // dp[(j * 2 + tl) * 2 + th]: ways with j letters of evil matched,
        // tl = still equal to s1's prefix, th = still equal to s2's prefix.
        var dp = new long[m * 4];
        dp[3] = 1; // j = 0, tl = 1, th = 1
        for (int i = 0; i < n; i++)
        {
            int loI = s1[i] - 'a', hiI = s2[i] - 'a';
            var next = new long[m * 4];
            for (int j = 0; j < m; j++)
            {
                for (int tl = 0; tl < 2; tl++)
                {
                    for (int th = 0; th < 2; th++)
                    {
                        long ways = dp[(j * 2 + tl) * 2 + th];
                        if (ways == 0) continue;
                        int lo = tl == 1 ? loI : 0;
                        int hi = th == 1 ? hiI : 25;
                        for (int c = lo; c <= hi; c++)
                        {
                            int nj = nxt[j, c];
                            if (nj == m) continue; // evil would appear
                            int ntl = tl == 1 && c == lo ? 1 : 0;
                            int nth = th == 1 && c == hi ? 1 : 0;
                            int idx = (nj * 2 + ntl) * 2 + nth;
                            next[idx] = (next[idx] + ways) % MOD;
                        }
                    }
                }
            }
            dp = next;
        }
        long total = 0;
        foreach (long v in dp) total = (total + v) % MOD;
        return (int)total;
    }
}
