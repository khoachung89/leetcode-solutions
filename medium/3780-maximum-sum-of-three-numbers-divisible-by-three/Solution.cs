public class Solution
{
    public int MaximumSum(int[] nums)
    {
        var groups = new List<int>[3];
        for (int r = 0; r < 3; r++) groups[r] = new List<int>();
        foreach (int x in nums) groups[x % 3].Add(x);
        foreach (var g in groups) g.Sort((a, b) => b.CompareTo(a));
        int best = 0;
        foreach (var g in groups)
        {
            if (g.Count >= 3) best = Math.Max(best, g[0] + g[1] + g[2]);
        }
        if (groups.All(g => g.Count > 0))
        {
            best = Math.Max(best, groups[0][0] + groups[1][0] + groups[2][0]);
        }
        return best;
    }
}
