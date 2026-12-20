public class Solution
{
    public long TaskSchedulerII(int[] tasks, int space)
    {
        var nextFree = new Dictionary<int, long>(); // task type -> first day it may run again
        long day = 0;
        foreach (int t in tasks)
        {
            day = Math.Max(day + 1, nextFree.TryGetValue(t, out long f) ? f : 0);
            nextFree[t] = day + space + 1;
        }
        return day;
    }
}
