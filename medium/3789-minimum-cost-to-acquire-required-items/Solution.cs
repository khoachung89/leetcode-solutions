public class Solution
{
    public long MinimumCost(int cost1, int cost2, int costBoth, int need1, int need2)
    {
        // k combined items, the rest bought separately
        long Cost(long k) =>
            k * costBoth + Math.Max(0, need1 - k) * cost1 + Math.Max(0, need2 - k) * cost2;
        // the cost is piecewise linear in k, so a minimum sits at an end or a bend
        return Math.Min(Cost(0), Math.Min(Cost(Math.Min(need1, need2)), Cost(Math.Max(need1, need2))));
    }
}
