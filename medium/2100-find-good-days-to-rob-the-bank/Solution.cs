public class Solution
{
    public IList<int> GoodDaysToRobBank(int[] security, int time)
    {
        int n = security.Length;
        // down[i]: days in a row up to i where guards never increased.
        // up[i]: days in a row from i on where guards never decreased.
        var down = new int[n];
        var up = new int[n];
        for (int i = 1; i < n; i++) if (security[i] <= security[i - 1]) down[i] = down[i - 1] + 1;
        for (int i = n - 2; i >= 0; i--) if (security[i] <= security[i + 1]) up[i] = up[i + 1] + 1;
        var result = new List<int>();
        for (int i = 0; i < n; i++) if (down[i] >= time && up[i] >= time) result.Add(i);
        return result;
    }
}
