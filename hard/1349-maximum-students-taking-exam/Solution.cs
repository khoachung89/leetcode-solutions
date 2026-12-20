public class Solution
{
    public int MaxStudents(char[][] seats)
    {
        int n = seats[0].Length;
        int full = 1 << n;
        // dp[mask]: most students so far when the current row's seated columns are `mask` (-1 = impossible).
        var dp = new int[full];
        Array.Fill(dp, -1);
        dp[0] = 0;
        foreach (var row in seats)
        {
            int free = 0;
            for (int c = 0; c < n; c++) if (row[c] == '.') free |= 1 << c;
            var next = new int[full];
            Array.Fill(next, -1);
            for (int mask = 0; mask < full; mask++)
            {
                // Only good seats, and nobody directly beside another student in the row.
                if ((mask & ~free) != 0 || (mask & (mask >> 1)) != 0) continue;
                int best = -1;
                for (int prev = 0; prev < full; prev++)
                {
                    if (dp[prev] < 0) continue;
                    // No student in front-left or front-right (diagonally ahead).
                    if ((mask & (prev << 1)) != 0 || (mask & (prev >> 1)) != 0) continue;
                    best = Math.Max(best, dp[prev]);
                }
                if (best >= 0) next[mask] = best + System.Numerics.BitOperations.PopCount((uint)mask);
            }
            dp = next;
        }
        return dp.Max();
    }
}
