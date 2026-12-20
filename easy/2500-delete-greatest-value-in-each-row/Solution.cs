public class Solution
{
    public int DeleteGreatestValue(int[][] grid)
    {
        var rows = grid.Select(r => r.OrderBy(x => x).ToArray()).ToArray();
        int total = 0;
        for (int c = 0; c < rows[0].Length; c++)
        {
            int best = 0;
            foreach (var r in rows) best = Math.Max(best, r[c]);
            total += best;
        }
        return total;
    }
}
