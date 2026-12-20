public class Solution
{
    public int TallestBillboard(int[] rods)
    {
        // dp[d] = the greatest height of the SHORTER support among all ways to
        // build two supports whose heights differ by d (-1 = not reachable).
        int total = rods.Sum();
        var dp = new int[total + 1];
        Array.Fill(dp, -1);
        dp[0] = 0;
        foreach (int r in rods)
        {
            var cur = (int[])dp.Clone(); // each rod is used at most once: read old, write new
            for (int d = 0; d <= total; d++)
            {
                if (dp[d] < 0) continue;
                int shortSide = dp[d];
                // 1) Put r on the taller support: difference grows, shorter side unchanged.
                if (d + r <= total) cur[d + r] = Math.Max(cur[d + r], shortSide);
                // 2) Put r on the shorter support.
                if (r <= d) cur[d - r] = Math.Max(cur[d - r], shortSide + r); // it stays shorter or ties
                else cur[r - d] = Math.Max(cur[r - d], shortSide + d); // it overtakes the other side
            }
            dp = cur;
        }
        return dp[0];
    }
}
