public class Solution
{
    public int FindPaths(int m, int n, int maxMove, int startRow, int startColumn)
    {
        const long MOD = 1_000_000_007;
        int[] dr = { 1, -1, 0, 0 };
        int[] dc = { 0, 0, 1, -1 };
        // cur[r, c] = number of ways to stand on (r, c) after the moves made so far.
        var cur = new long[m, n];
        cur[startRow, startColumn] = 1;
        long result = 0;
        for (int step = 0; step < maxMove; step++)
        {
            var nxt = new long[m, n];
            for (int r = 0; r < m; r++)
            {
                for (int c = 0; c < n; c++)
                {
                    long ways = cur[r, c];
                    if (ways == 0) continue;
                    for (int d = 0; d < 4; d++)
                    {
                        int nr = r + dr[d], nc = c + dc[d];
                        if (nr >= 0 && nr < m && nc >= 0 && nc < n) nxt[nr, nc] = (nxt[nr, nc] + ways) % MOD;
                        else result = (result + ways) % MOD; // this move leaves the grid
                    }
                }
            }
            cur = nxt;
        }
        return (int)result;
    }
}
