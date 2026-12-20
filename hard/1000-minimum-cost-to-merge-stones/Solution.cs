public class Solution
{
    public int MergeStones(int[] stones, int k)
    {
        int n = stones.Length;
        // Each merge removes k - 1 piles; we must go from n piles down to exactly 1.
        if ((n - 1) % (k - 1) != 0) return -1;
        var prefix = new int[n + 1];
        for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] + stones[i];
        // dp[i, j]: least cost to merge stones[i..j] into as few piles as possible,
        // which is ((j - i) % (k - 1)) + 1 piles.
        var dp = new int[n, n];
        for (int len = k; len <= n; len++)
        {
            for (int i = 0; i + len - 1 < n; i++)
            {
                int j = i + len - 1;
                int best = int.MaxValue;
                // Left part stones[i..mid] collapses to a single pile (mid steps by k - 1).
                for (int mid = i; mid < j; mid += k - 1)
                {
                    best = Math.Min(best, dp[i, mid] + dp[mid + 1, j]);
                }
                if ((len - 1) % (k - 1) == 0) best += prefix[j + 1] - prefix[i]; // merge into one pile
                dp[i, j] = best;
            }
        }
        return dp[0, n - 1];
    }
}
