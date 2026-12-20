public class Solution
{
    public int NumberOfCombinations(string num)
    {
        const int MOD = 1_000_000_007;
        int n = num.Length;
        // g[i][l]: ways to split num[i..] when its first number has length >= l
        // (l in 1..n-i; index n-i+1 is a 0 sentinel).
        var g = new int[n][];
        // lcp[j]: longest common prefix of num[i..] and num[j..] for the current i
        var lcp = new int[n + 1];
        for (int i = n - 1; i >= 0; i--)
        {
            char ci = num[i];
            for (int j = i + 1; j < n; j++)
                lcp[j] = num[j] == ci ? lcp[j + 1] + 1 : 0; // lcp[j + 1] still holds row i + 1
            var row = new int[n - i + 2];
            g[i] = row;
            if (ci == '0') continue; // no number may start with 0
            for (int l = n - i; l >= 1; l--)
            {
                int j = i + l;
                int cnt;
                if (j == n) cnt = 1;
                else if (l <= n - j)
                {
                    int c = lcp[j];
                    cnt = (c >= l || num[i + c] < num[j + c]) ? g[j][l] : g[j][l + 1];
                }
                else cnt = 0;
                row[l] = (cnt + row[l + 1]) % MOD;
            }
        }
        return n > 0 ? g[0][1] : 0;
    }
}
