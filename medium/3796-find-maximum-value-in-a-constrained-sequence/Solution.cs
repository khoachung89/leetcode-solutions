public class Solution
{
    public int FindMaxVal(int n, int[][] restrictions, int[] diff)
    {
        var cap = new long[n]; // upper bound every valid sequence respects
        Array.Fill(cap, long.MaxValue / 4);
        cap[0] = 0;
        foreach (var r in restrictions) cap[r[0]] = Math.Min(cap[r[0]], r[1]);
        // a value can rise at most diff[i] per step, from either side
        for (int i = 0; i < n - 1; i++) cap[i + 1] = Math.Min(cap[i + 1], cap[i] + diff[i]);
        for (int i = n - 2; i >= 0; i--) cap[i] = Math.Min(cap[i], cap[i + 1] + diff[i]);
        // the caps themselves form a valid sequence, so the largest cap is reachable
        return (int)cap.Max();
    }
}
