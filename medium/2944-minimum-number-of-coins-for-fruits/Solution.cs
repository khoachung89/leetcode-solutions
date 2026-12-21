public class Solution
{
    public int MinimumCoins(int[] prices)
    {
        int n = prices.Length;
        // dp[i] (1-based): fewest coins to own fruits i..n when fruit i is bought.
        // Buying fruit i makes fruits i+1..2i free, so the next purchase j lies in
        // i+1..2i+1; j = n+1 means nothing is left to buy (dp[n+1] = 0).
        var dp = new int[n + 2];
        var window = new int[n + 2]; // deque of indexes, dp increasing from head to tail
        int head = 0, tail = 0;
        for (int i = n; i >= 1; i--)
        {
            int j = i + 1;
            while (tail > head && dp[window[tail - 1]] >= dp[j]) tail--;
            window[tail++] = j;
            while (window[head] > 2 * i + 1) head++; // too far to the right to be the next purchase
            dp[i] = prices[i - 1] + dp[window[head]];
        }
        return dp[1];
    }
}
