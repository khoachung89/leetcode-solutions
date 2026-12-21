public class Solution
{
    public long MaximumTotalDamage(int[] power)
    {
        var cnt = new Dictionary<int, long>();
        foreach (int p in power) cnt[p] = cnt.GetValueOrDefault(p) + 1;
        var vals = cnt.Keys.ToArray();
        Array.Sort(vals);
        var dp = new long[vals.Length + 1]; // dp[i] = best using the first i distinct values
        int j = 0; // vals[0..j) are all < vals[i] - 2
        for (int i = 0; i < vals.Length; i++)
        {
            long v = vals[i];
            while (vals[j] < v - 2) j++;
            dp[i + 1] = Math.Max(dp[i], dp[j] + v * cnt[vals[i]]);
        }
        return dp[vals.Length];
    }
}
