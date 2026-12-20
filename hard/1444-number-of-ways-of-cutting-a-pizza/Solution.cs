public class Solution
{
    public int Ways(string[] pizza, int k)
    {
        const int MOD = 1_000_000_007;
        int rows = pizza.Length, cols = pizza[0].Length;
        // apples[r, c]: apples in the piece that keeps rows r.. and columns c..
        var apples = new int[rows + 1, cols + 1];
        for (int r = rows - 1; r >= 0; r--)
            for (int c = cols - 1; c >= 0; c--)
                apples[r, c] = (pizza[r][c] == 'A' ? 1 : 0) + apples[r + 1, c] + apples[r, c + 1] - apples[r + 1, c + 1];
        // dp[r, c]: ways to cut the piece (r, c) into the current number of pieces.
        var dp = new int[rows + 1, cols + 1];
        for (int r = 0; r <= rows; r++)
            for (int c = 0; c <= cols; c++)
                dp[r, c] = apples[r, c] > 0 ? 1 : 0;
        for (int pieces = 2; pieces <= k; pieces++)
        {
            var nxt = new int[rows + 1, cols + 1];
            for (int r = 0; r < rows; r++)
            {
                for (int c = 0; c < cols; c++)
                {
                    long total = 0;
                    // Horizontal cut: give away rows r..nr-1, which must hold an apple.
                    for (int nr = r + 1; nr < rows; nr++)
                        if (apples[r, c] - apples[nr, c] > 0) total += dp[nr, c];
                    // Vertical cut: give away columns c..nc-1.
                    for (int nc = c + 1; nc < cols; nc++)
                        if (apples[r, c] - apples[r, nc] > 0) total += dp[r, nc];
                    nxt[r, c] = (int)(total % MOD);
                }
            }
            dp = nxt;
        }
        return dp[0, 0];
    }
}
