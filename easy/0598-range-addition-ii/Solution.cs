public class Solution
{
    public int MaxCount(int m, int n, int[][] ops)
    {
        // Every operation covers a top-left rectangle, so the cells covered by
        // all of them (the maximum) form the intersection: min rows x min columns.
        int rows = m, cols = n;
        foreach (var op in ops)
        {
            rows = Math.Min(rows, op[0]);
            cols = Math.Min(cols, op[1]);
        }
        return rows * cols;
    }
}
