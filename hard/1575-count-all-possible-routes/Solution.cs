public class Solution
{
    public int CountRoutes(int[] locations, int start, int finish, int fuel)
    {
        const int MOD = 1_000_000_007;
        int n = locations.Length;
        // dp[f, i] = routes that end at finish, starting at city i with f fuel left
        var dp = new int[fuel + 1, n];
        for (int f = 0; f <= fuel; f++)
        {
            for (int i = 0; i < n; i++)
            {
                int ways = i == finish ? 1 : 0; // stopping here is one route
                for (int j = 0; j < n; j++)
                {
                    if (j == i) continue;
                    int cost = Math.Abs(locations[i] - locations[j]);
                    if (cost <= f) ways = (ways + dp[f - cost, j]) % MOD;
                }
                dp[f, i] = ways;
            }
        }
        return dp[fuel, start];
    }
}
