public class Solution
{
    public int MinimumEffort(int[][] tasks)
    {
        // Do tasks with the largest slack (minimum - actual) first.
        // Build the answer backwards: process the task done LAST first.
        var order = tasks.OrderBy(t => t[1] - t[0]).ToArray();
        int need = 0; // energy needed to finish the tasks processed so far
        foreach (var t in order) need = Math.Max(need + t[0], t[1]);
        return need;
    }
}
