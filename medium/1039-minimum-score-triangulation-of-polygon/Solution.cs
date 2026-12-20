public class Solution
{
    public int MinScoreTriangulation(int[] values)
    {
        int n = values.Length;
        // dp[i, j]: cheapest triangulation of the sub-polygon with vertices i..j.
        var dp = new int[n, n];
        for (int len = 2; len < n; len++)
        {
            for (int i = 0; i + len < n; i++)
            {
                int j = i + len;
                int best = int.MaxValue;
                for (int k = i + 1; k < j; k++)
                {
                    // k: third vertex of the triangle on edge (i, j)
                    int cost = dp[i, k] + dp[k, j] + values[i] * values[k] * values[j];
                    if (cost < best) best = cost;
                }
                dp[i, j] = best;
            }
        }
        return dp[0, n - 1];
    }
}
