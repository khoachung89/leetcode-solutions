public class Solution
{
    public int MaxSelectedElements(int[] nums)
    {
        // dp[v] = longest run of consecutive values ending at v built so far
        var dp = new Dictionary<int, int>();
        int Get(int v) => dp.TryGetValue(v, out var c) ? c : 0;
        var sorted = (int[])nums.Clone();
        Array.Sort(sorted);
        int best = 0;
        foreach (var x in sorted)
        {
            // use x as x + 1 first, so it reads dp[x] from before x is counted
            dp[x + 1] = Math.Max(Get(x + 1), Get(x) + 1);
            dp[x] = Math.Max(Get(x), Get(x - 1) + 1);
            best = Math.Max(best, Math.Max(dp[x], dp[x + 1]));
        }
        return best;
    }
}
