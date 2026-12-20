public class Solution
{
    public int[] PathsWithMaxScore(IList<string> board)
    {
        const int MOD = 1000000007;
        int n = board.Count;
        // best[i, j]: max score from (i, j) to 'S'; ways[i, j]: paths with that score (0 = unreachable).
        var best = new int[n + 1, n + 1];
        var ways = new int[n + 1, n + 1];
        ways[n - 1, n - 1] = 1;
        int[][] steps = { new[] { 1, 0 }, new[] { 0, 1 }, new[] { 1, 1 } };
        for (int i = n - 1; i >= 0; i--)
        {
            for (int j = n - 1; j >= 0; j--)
            {
                char ch = board[i][j];
                if (ch == 'X' || ch == 'S') continue;
                int top = -1, cnt = 0;
                // (i, j) is fed by its down, right and down-right neighbours.
                foreach (var s in steps)
                {
                    int a = i + s[0], b = j + s[1];
                    if (ways[a, b] == 0) continue;
                    if (best[a, b] > top)
                    {
                        top = best[a, b];
                        cnt = ways[a, b];
                    }
                    else if (best[a, b] == top)
                    {
                        cnt = (cnt + ways[a, b]) % MOD;
                    }
                }
                if (cnt != 0)
                {
                    best[i, j] = top + (ch == 'E' ? 0 : ch - '0');
                    ways[i, j] = cnt;
                }
            }
        }
        return ways[0, 0] != 0 ? new[] { best[0, 0], ways[0, 0] } : new[] { 0, 0 };
    }
}
