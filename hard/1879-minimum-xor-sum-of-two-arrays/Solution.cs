public class Solution
{
    public int MinimumXORSum(int[] nums1, int[] nums2)
    {
        int n = nums1.Length;
        int full = 1 << n;
        // dp[mask]: best sum pairing nums1[0..k-1] with the nums2 indexes in mask, k = popcount(mask)
        var dp = new int[full];
        Array.Fill(dp, int.MaxValue);
        dp[0] = 0;
        for (int mask = 0; mask < full; mask++)
        {
            if (dp[mask] == int.MaxValue) continue;
            int i = System.Numerics.BitOperations.PopCount((uint)mask);
            if (i == n) continue;
            for (int j = 0; j < n; j++)
            {
                if ((mask & (1 << j)) != 0) continue;
                int nxt = mask | (1 << j);
                int cand = dp[mask] + (nums1[i] ^ nums2[j]);
                if (cand < dp[nxt]) dp[nxt] = cand;
            }
        }
        return dp[full - 1];
    }
}
