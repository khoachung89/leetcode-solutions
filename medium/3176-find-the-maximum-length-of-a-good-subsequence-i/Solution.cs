public class Solution
{
    public int MaximumLength(int[] nums, int k)
    {
        // dp[v][j]: longest good subsequence ending with value v using at most j changes
        var dp = new Dictionary<int, int[]>();
        var best = new int[k + 1]; // best[j]: max of dp[v][j] over all values v
        foreach (int x in nums)
        {
            if (!dp.TryGetValue(x, out var row))
            {
                row = new int[k + 1];
                dp[x] = row;
            }
            for (int j = k; j >= 0; j--)
            {
                // descending, so best[j - 1] is still the old value
                row[j] = Math.Max(row[j], j > 0 ? best[j - 1] : 0) + 1;
                best[j] = Math.Max(best[j], row[j]);
            }
        }
        return best[k];
    }
}
