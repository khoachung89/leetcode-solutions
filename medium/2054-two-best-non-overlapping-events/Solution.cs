public class Solution
{
    public int MaxTwoEvents(int[][] events)
    {
        var sorted = events.OrderBy(e => e[0]).ToArray();
        int n = sorted.Length;
        var best = new int[n + 1];
        for (int i = n - 1; i >= 0; i--) best[i] = Math.Max(best[i + 1], sorted[i][2]);
        int answer = 0;
        foreach (var e in sorted)
        {
            int end = e[1];
            int lo = 0, hi = n;
            while (lo < hi)
            {
                int mid = (lo + hi) / 2;
                if (sorted[mid][0] > end) hi = mid;
                else lo = mid + 1;
            }
            answer = Math.Max(answer, e[2] + best[lo]);
        }
        return answer;
    }
}
