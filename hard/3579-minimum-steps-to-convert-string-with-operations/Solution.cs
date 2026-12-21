public class Solution
{
    public int MinOperations(string word1, string word2)
    {
        int n = word1.Length;
        var dp = new int[n + 1]; // dp[i] = cheapest way to fix word1[0..i-1]
        Array.Fill(dp, int.MaxValue);
        dp[0] = 0;
        for (int i = 1; i <= n; i++)
        {
            for (int j = 0; j < i; j++)
            {
                string a = word1.Substring(j, i - j), b = word2.Substring(j, i - j);
                var revChars = a.ToCharArray();
                Array.Reverse(revChars);
                int cost = Math.Min(FixCost(a, b), 1 + FixCost(new string(revChars), b));
                if (dp[j] + cost < dp[i]) dp[i] = dp[j] + cost;
            }
        }
        return dp[n];
    }

    private static int FixCost(string a, string b)
    {
        // replace costs 1 per wrong position; one swap repairs a pair (x->y, y->x)
        var cnt = new int[26, 26];
        int wrong = 0, swaps = 0;
        for (int i = 0; i < a.Length; i++)
        {
            int x = a[i] - 'a', y = b[i] - 'a';
            if (x == y) continue;
            wrong++;
            if (cnt[y, x] > 0)
            {
                cnt[y, x]--;
                swaps++;
            }
            else cnt[x, y]++;
        }
        return wrong - swaps;
    }
}
