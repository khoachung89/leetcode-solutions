public class Solution
{
    public int CountWays(int[][] ranges)
    {
        const int MOD = 1_000_000_007;
        var sorted = ranges.OrderBy(r => r[0]).ToArray();
        long ways = 1;
        int reach = -1; // largest end seen in the current connected block
        foreach (var r in sorted)
        {
            if (r[0] > reach) ways = ways * 2 % MOD; // a new block that overlaps nothing before it
            reach = Math.Max(reach, r[1]);
        }
        return (int)ways;
    }
}
