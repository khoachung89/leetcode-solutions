public class Solution
{
    public double ChampagneTower(int poured, int query_row, int query_glass)
    {
        var row = new double[] { poured }; // total liquid that flows into each glass of the current row
        for (int r = 0; r < query_row; r++)
        {
            var nxt = new double[r + 2];
            for (int g = 0; g < row.Length; g++)
            {
                double extra = (row[g] - 1) / 2; // overflow beyond the glass's 1 cup, split in two
                if (extra > 0)
                {
                    nxt[g] += extra;
                    nxt[g + 1] += extra;
                }
            }
            row = nxt;
        }
        return Math.Min(1.0, row[query_glass]);
    }
}
