public class Solution
{
    public int EarliestTime(int[][] tasks)
    {
        int best = int.MaxValue;
        foreach (var task in tasks) best = Math.Min(best, task[0] + task[1]);
        return best;
    }
}
