public class Solution
{
    public int MinCostClimbingStairs(int[] cost)
    {
        int a = 0, b = 0; // cheapest cost to stand on step i - 2 and step i - 1
        for (int i = 2; i <= cost.Length; i++)
        {
            (a, b) = (b, Math.Min(b + cost[i - 1], a + cost[i - 2]));
        }
        return b;
    }
}
