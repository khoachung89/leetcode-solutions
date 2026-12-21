public class Solution
{
    public int MaxFreeTime(int eventTime, int k, int[] startTime, int[] endTime)
    {
        int n = startTime.Length;
        // gaps[i] = free time before meeting i; gaps[n] = free time after the last one
        var gaps = new int[n + 1];
        gaps[0] = startTime[0];
        for (int i = 1; i < n; i++) gaps[i] = startTime[i] - endTime[i - 1];
        gaps[n] = eventTime - endTime[n - 1];
        int w = Math.Min(k + 1, n + 1); // moving k meetings merges k + 1 neighbouring gaps
        int cur = 0;
        for (int i = 0; i < w; i++) cur += gaps[i];
        int best = cur;
        for (int i = w; i <= n; i++)
        {
            cur += gaps[i] - gaps[i - w];
            best = Math.Max(best, cur);
        }
        return best;
    }
}
