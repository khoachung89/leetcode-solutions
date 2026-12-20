public class Solution
{
    public int MaximumWealth(int[][] accounts)
    {
        int best = 0;
        foreach (var row in accounts)
        {
            int total = 0;
            foreach (int money in row) total += money;
            best = Math.Max(best, total);
        }
        return best;
    }
}
