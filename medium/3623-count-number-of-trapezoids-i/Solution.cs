public class Solution
{
    public int CountTrapezoids(int[][] points)
    {
        const long MOD = 1_000_000_007;
        var rows = new Dictionary<int, long>();
        foreach (var p in points) rows[p[1]] = rows.GetValueOrDefault(p[1]) + 1;
        long ans = 0, prefix = 0; // prefix: horizontal-segment counts on the rows seen so far
        foreach (long cnt in rows.Values)
        {
            long seg = cnt * (cnt - 1) / 2 % MOD;
            ans = (ans + seg * prefix) % MOD;
            prefix = (prefix + seg) % MOD;
        }
        return (int)ans;
    }
}
