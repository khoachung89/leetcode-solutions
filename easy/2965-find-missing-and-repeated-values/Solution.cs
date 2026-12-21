public class Solution
{
    public int[] FindMissingAndRepeatedValues(int[][] grid)
    {
        int n2 = grid.Length * grid.Length;
        var seen = new int[n2 + 1]; // how many times each value 1..n^2 appears
        foreach (var row in grid)
            foreach (int v in row) seen[v]++;
        int repeated = 0, missing = 0;
        for (int v = 1; v <= n2; v++)
        {
            if (seen[v] == 2) repeated = v;
            else if (seen[v] == 0) missing = v;
        }
        return new[] { repeated, missing };
    }
}
