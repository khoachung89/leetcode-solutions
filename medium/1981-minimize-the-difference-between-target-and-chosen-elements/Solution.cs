public class Solution
{
    public int MinimizeTheDifference(int[][] mat, int target)
    {
        // reach[s]: some choice so far sums to s (only s <= target is kept);
        // over: the smallest reachable sum above target (larger ones never help).
        var reach = new bool[target + 1];
        reach[0] = true;
        int over = int.MaxValue / 2;
        foreach (var row in mat)
        {
            var vals = row.Distinct().OrderBy(v => v).ToArray();
            var nxt = new bool[target + 1];
            int newOver = over + vals[0]; // extend the best over-target sum by the smallest value
            for (int s = 0; s <= target; s++)
            {
                if (!reach[s]) continue;
                foreach (int v in vals)
                {
                    int t = s + v;
                    if (t > target)
                    {
                        if (t < newOver) newOver = t;
                        break; // values are sorted: the rest are larger still
                    }
                    nxt[t] = true;
                }
            }
            reach = nxt;
            over = Math.Min(newOver, int.MaxValue / 2);
        }
        int best = over - target;
        for (int s = target; s >= 0; s--)
        {
            if (reach[s])
            {
                best = Math.Min(best, target - s);
                break;
            }
        }
        return best;
    }
}
