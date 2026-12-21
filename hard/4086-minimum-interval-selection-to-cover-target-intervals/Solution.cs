public class Solution
{
    public int MinSelection(int[][] availableIntervals, int[][] targetIntervals)
    {
        // 1. merge the targets into disjoint blocks (closed intervals sharing a point join)
        var targets = targetIntervals.OrderBy(t => t[0]).ThenBy(t => t[1]).ToArray();
        var blocks = new List<int[]>();
        foreach (var t in targets)
        {
            if (blocks.Count > 0 && t[0] <= blocks[^1][1])
                blocks[^1][1] = Math.Max(blocks[^1][1], t[1]);
            else
                blocks.Add(new[] { t[0], t[1] });
        }
        var avail = availableIntervals.OrderBy(t => t[0]).ThenBy(t => t[1]).ToArray();
        int k = 0;
        int best = -1; // largest right end among intervals that start at or before the need point
        int reach = -1; // everything required up to reach is covered
        int count = 0;
        foreach (var blk in blocks)
        {
            int a = blk[0], b = blk[1];
            while (reach < b)
            {
                // need the point a itself, or the points just after reach
                bool strict = reach >= a;
                int x = strict ? reach : a;
                while (k < avail.Length && avail[k][0] <= x)
                {
                    best = Math.Max(best, avail[k][1]);
                    k++;
                }
                if (best < x || (strict && best == x)) return -1;
                reach = best;
                count++;
            }
        }
        return count;
    }
}
