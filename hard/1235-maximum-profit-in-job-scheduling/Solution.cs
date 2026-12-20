public class Solution
{
    public int JobScheduling(int[] startTime, int[] endTime, int[] profit)
    {
        int n = startTime.Length;
        var order = Enumerable.Range(0, n).OrderBy(i => endTime[i]).ToArray();
        var ends = order.Select(i => endTime[i]).ToArray();
        // best[i] = best profit using only the first i jobs (by end time)
        var best = new int[n + 1];
        for (int i = 0; i < n; i++)
        {
            int start = startTime[order[i]];
            // count jobs among the first i that end no later than this job starts
            int lo = 0, hi = i;
            while (lo < hi)
            {
                int mid = (lo + hi) / 2;
                if (ends[mid] <= start) lo = mid + 1;
                else hi = mid;
            }
            best[i + 1] = Math.Max(best[i], best[lo] + profit[order[i]]);
        }
        return best[n];
    }
}
