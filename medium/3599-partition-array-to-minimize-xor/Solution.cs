public class Solution
{
    public int MinXor(int[] nums, int k)
    {
        int n = nums.Length;
        var px = new int[n + 1];
        for (int i = 0; i < n; i++) px[i + 1] = px[i] ^ nums[i];
        // dp[i]: best largest XOR when nums[0..i-1] is cut into the current number of parts
        var dp = new int[n + 1];
        Array.Fill(dp, int.MaxValue);
        for (int i = 1; i <= n; i++) dp[i] = px[i];
        for (int parts = 2; parts <= k; parts++)
        {
            var ndp = new int[n + 1];
            Array.Fill(ndp, int.MaxValue);
            for (int i = parts; i <= n; i++)
            {
                int best = int.MaxValue;
                for (int p = parts - 1; p < i; p++)
                {
                    int cand = Math.Max(dp[p], px[i] ^ px[p]);
                    if (cand < best) best = cand;
                }
                ndp[i] = best;
            }
            dp = ndp;
        }
        return dp[n];
    }
}
