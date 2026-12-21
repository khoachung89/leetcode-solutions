public class Solution
{
    public int[] MinCosts(int[] cost)
    {
        // reaching position i means paying someone at or before i; the cheapest one wins
        var answer = new int[cost.Length];
        int best = cost[0];
        for (int i = 0; i < cost.Length; i++)
        {
            best = Math.Min(best, cost[i]);
            answer[i] = best;
        }
        return answer;
    }
}
