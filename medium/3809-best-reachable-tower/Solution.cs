public class Solution
{
    public int[] BestTower(int[][] towers, int[] center, int radius)
    {
        int cx = center[0], cy = center[1];
        int bq = -1, bx = -1, by = -1;
        foreach (var t in towers)
        {
            int x = t[0], y = t[1], q = t[2];
            if (Math.Abs(x - cx) + Math.Abs(y - cy) > radius) continue;
            if (q > bq || (q == bq && (x < bx || (x == bx && y < by))))
            {
                bq = q; bx = x; by = y;
            }
        }
        return new[] { bx, by };
    }
}
