public class Solution
{
    public int MaxScore(IList<IList<int>> grid)
    {
        int rows = grid.Count;
        // for each value, the bitmask of rows that contain it
        var rowsOf = new Dictionary<int, int>();
        for (int r = 0; r < rows; r++)
        {
            foreach (int v in grid[r])
            {
                rowsOf.TryGetValue(v, out int m);
                rowsOf[v] = m | (1 << r);
            }
        }

        int full = 1 << rows;
        var dp = new int[full]; // dp[mask] = best sum using exactly the rows in mask
        Array.Fill(dp, -1);
        dp[0] = 0;
        foreach (var (v, maskV) in rowsOf)
        {
            var next = (int[])dp.Clone(); // skipping value v is always allowed
            for (int mask = 0; mask < full; mask++)
            {
                if (dp[mask] < 0) continue;
                int free = maskV & ~mask;
                while (free != 0)
                {
                    int bit = free & -free;
                    free ^= bit;
                    int cand = dp[mask] + v;
                    if (cand > next[mask | bit]) next[mask | bit] = cand;
                }
            }
            dp = next;
        }
        return dp.Max();
    }
}
