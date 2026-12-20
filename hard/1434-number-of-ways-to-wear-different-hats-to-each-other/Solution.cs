public class Solution
{
    public int NumberWays(IList<IList<int>> hats)
    {
        const int MOD = 1_000_000_007;
        int n = hats.Count;
        // For each hat, the people who like it.
        var fans = new List<int>[41];
        for (int h = 0; h <= 40; h++) fans[h] = new List<int>();
        for (int person = 0; person < n; person++)
            foreach (int h in hats[person]) fans[h].Add(person);

        int full = (1 << n) - 1;
        // dp[mask] = ways to give distinct hats (among those processed so far) to exactly the
        // people in mask. Each hat goes to nobody or to one fan.
        var dp = new long[1 << n];
        dp[0] = 1;
        for (int h = 1; h <= 40; h++)
        {
            if (fans[h].Count == 0) continue;
            // Downward over masks so each hat is used at most once (like 0/1 knapsack).
            for (int mask = full; mask >= 0; mask--)
            {
                long ways = dp[mask];
                if (ways == 0) continue;
                foreach (int p in fans[h])
                {
                    int bit = 1 << p;
                    if ((mask & bit) == 0) dp[mask | bit] = (dp[mask | bit] + ways) % MOD;
                }
            }
        }
        return (int)dp[full];
    }
}
