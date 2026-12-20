public class Solution
{
    public int FindMinimumTime(int[][] tasks)
    {
        var sorted = tasks.OrderBy(t => t[1]).ToArray();
        int limit = sorted.Max(t => t[1]);
        var on = new bool[limit + 1];
        int total = 0;
        foreach (var t in sorted)
        {
            int start = t[0], end = t[1], need = t[2];
            for (int s = start; s <= end; s++)
            {
                if (on[s]) need--;
            }
            for (int s = end; need > 0; s--)
            {
                if (!on[s])
                {
                    on[s] = true;
                    need--;
                    total++;
                }
            }
        }
        return total;
    }
}
