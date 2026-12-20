public class Solution
{
    public int MaxCompatibilitySum(int[][] students, int[][] mentors)
    {
        int m = students.Length, q = students[0].Length;
        // score[i, j]: number of matching answers between student i and mentor j
        var score = new int[m, m];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < m; j++)
                for (int k = 0; k < q; k++)
                    if (students[i][k] == mentors[j][k]) score[i, j]++;
        // dp[mask]: best total when the first popcount(mask) students got the mentors in mask
        var dp = new int[1 << m];
        Array.Fill(dp, -1);
        dp[0] = 0;
        for (int mask = 0; mask < 1 << m; mask++)
        {
            if (dp[mask] < 0) continue;
            int i = System.Numerics.BitOperations.PopCount((uint)mask);
            if (i == m) continue;
            for (int j = 0; j < m; j++)
            {
                if ((mask & (1 << j)) != 0) continue;
                int next = mask | (1 << j);
                dp[next] = Math.Max(dp[next], dp[mask] + score[i, j]);
            }
        }
        return dp[(1 << m) - 1];
    }
}
