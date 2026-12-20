public class Solution
{
    public int MinOperations(int[][] grid, int x)
    {
        int[] vals = grid.SelectMany(row => row).ToArray();
        Array.Sort(vals);
        int r = vals[0] % x;
        foreach (int v in vals) if (v % x != r) return -1; // some cell can never reach the others
        int median = vals[vals.Length / 2];
        int ops = 0;
        foreach (int v in vals) ops += Math.Abs(v - median) / x;
        return ops;
    }
}
