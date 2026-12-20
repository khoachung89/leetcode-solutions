public class Solution
{
    public int MinimumTotal(IList<IList<int>> triangle)
    {
        // best[j] = cheapest path from position j of the current row down to the bottom.
        var best = triangle[triangle.Count - 1].ToArray();
        for (int i = triangle.Count - 2; i >= 0; i--)
        {
            var row = triangle[i];
            for (int j = 0; j < row.Count; j++)
            {
                // best[j + 1] is still the lower row's value; best[j] is overwritten last.
                best[j] = row[j] + Math.Min(best[j], best[j + 1]);
            }
        }
        return best[0];
    }
}
