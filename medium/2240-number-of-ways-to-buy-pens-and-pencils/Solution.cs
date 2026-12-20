public class Solution
{
    public long WaysToBuyPensPencils(int total, int cost1, int cost2)
    {
        long ways = 0;
        // Fix the number of pens; the money left decides how many pencil counts fit (0 included).
        for (long left = total; left >= 0; left -= cost1)
        {
            ways += left / cost2 + 1;
        }
        return ways;
    }
}
