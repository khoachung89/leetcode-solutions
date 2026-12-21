public class Solution
{
    // Removing a run of k consecutive bars merges k + 1 unit cells.
    static int WidestGap(int[] bars)
    {
        var b = (int[])bars.Clone();
        Array.Sort(b);
        int best = 1, run = 1;
        for (int i = 1; i < b.Length; i++)
        {
            run = b[i] == b[i - 1] + 1 ? run + 1 : 1;
            best = Math.Max(best, run);
        }
        return best + 1;
    }

    public int MaximizeSquareHoleArea(int n, int m, int[] hBars, int[] vBars)
    {
        int side = Math.Min(WidestGap(hBars), WidestGap(vBars));
        return side * side;
    }
}
