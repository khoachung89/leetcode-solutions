public class Solution
{
    public int FindMaxForm(string[] strs, int m, int n)
    {
        // best[z, o]: largest subset using at most z zeros and o ones.
        var best = new int[m + 1, n + 1];
        foreach (var s in strs)
        {
            int zeros = s.Count(ch => ch == '0');
            int ones = s.Length - zeros;
            // Go downward so each string is used at most once (0/1 knapsack).
            for (int z = m; z >= zeros; z--)
                for (int o = n; o >= ones; o--)
                    best[z, o] = Math.Max(best[z, o], best[z - zeros, o - ones] + 1);
        }
        return best[m, n];
    }
}
