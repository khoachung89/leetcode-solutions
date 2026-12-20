public class Solution
{
    public int StoneGameVIII(int[] stones)
    {
        int n = stones.Length;
        var prefix = new long[n];
        prefix[0] = stones[0];
        for (int i = 1; i < n; i++) prefix[i] = prefix[i - 1] + stones[i];
        // best = best score difference for the player to move when the next merge
        // may end at any index >= i; ending at the last index is always allowed.
        long best = prefix[n - 1];
        for (int i = n - 2; i >= 1; i--)
        {
            best = Math.Max(best, prefix[i] - best);
        }
        return (int)best;
    }
}
