public class Solution
{
    public int MinHeightShelves(int[][] books, int shelfWidth)
    {
        int n = books.Length;
        // dp[i] = smallest total height that holds the first i books
        var dp = new int[n + 1];
        for (int i = 1; i <= n; i++)
        {
            dp[i] = int.MaxValue;
            int width = 0, height = 0;
            // books j..i-1 (0-based) share the last shelf
            for (int j = i - 1; j >= 0; j--)
            {
                width += books[j][0];
                if (width > shelfWidth) break;
                height = Math.Max(height, books[j][1]);
                dp[i] = Math.Min(dp[i], dp[j] + height);
            }
        }
        return dp[n];
    }
}
