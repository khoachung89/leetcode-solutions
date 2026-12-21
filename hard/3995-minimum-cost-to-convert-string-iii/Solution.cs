public class Solution
{
    public int MinCost(string source, string target, IList<IList<string>> rules, int[] costs)
    {
        int n = source.Length;
        const int INF = int.MaxValue;
        // Each position is either left alone (it must already match) or covered by exactly one
        // application, which sees the original characters and writes its replacement.
        int r = rules.Count;
        var patterns = new string[r];
        var repls = new string[r];
        var cost = new int[r];
        for (int i = 0; i < r; i++)
        {
            patterns[i] = rules[i][0];
            repls[i] = rules[i][1];
            cost[i] = costs[i] + patterns[i].Count(c => c == '*');
        }
        var dp = new int[n + 1]; // dp[i] = cheapest way to finish the first i positions
        Array.Fill(dp, INF);
        dp[0] = 0;
        for (int i = 0; i < n; i++)
        {
            if (dp[i] == INF) continue;
            if (source[i] == target[i] && dp[i] < dp[i + 1]) dp[i + 1] = dp[i];
            for (int q = 0; q < r; q++)
            {
                string pattern = patterns[q], repl = repls[q];
                int len = pattern.Length;
                if (i + len > n || dp[i] + cost[q] >= dp[i + len]) continue;
                bool ok = true;
                for (int j = 0; j < len; j++)
                {
                    if (repl[j] != target[i + j] || (pattern[j] != '*' && pattern[j] != source[i + j]))
                    {
                        ok = false;
                        break;
                    }
                }
                if (ok) dp[i + len] = dp[i] + cost[q];
            }
        }
        return dp[n] == INF ? -1 : dp[n];
    }
}
