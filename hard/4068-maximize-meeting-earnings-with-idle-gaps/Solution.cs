public class Solution
{
    public long MaxEarnings(int[][] meetings)
    {
        var ms = meetings.OrderBy(m => m[1]).ToArray();
        int n = ms.Length;
        // pref[i] = max over the first i meetings (by end) of best[j] - end_j
        var pref = new long[n + 1];
        pref[0] = long.MinValue;
        long answer = 0;
        for (int i = 0; i < n; i++)
        {
            int s = ms[i][0], e = ms[i][1], r = ms[i][2];
            int lo = 0, hi = n; // count meetings whose end is <= s
            while (lo < hi)
            {
                int mid = (lo + hi) >> 1;
                if (ms[mid][1] <= s) lo = mid + 1; else hi = mid;
            }
            long best = r;
            if (lo > 0) best = Math.Max(best, (long)r + s + pref[lo]);
            answer = Math.Max(answer, best);
            pref[i + 1] = Math.Max(pref[i], best - e);
        }
        return answer;
    }
}
