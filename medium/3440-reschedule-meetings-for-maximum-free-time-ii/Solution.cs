public class Solution
{
    public int MaxFreeTime(int eventTime, int[] startTime, int[] endTime)
    {
        int n = startTime.Length;
        var gaps = new int[n + 1];
        gaps[0] = startTime[0];
        for (int i = 1; i < n; i++) gaps[i] = startTime[i] - endTime[i - 1];
        gaps[n] = eventTime - endTime[n - 1];
        var pre = new int[n + 1]; // pre[j] = max(gaps[0..j])
        var suf = new int[n + 2]; // suf[j] = max(gaps[j..n])
        pre[0] = gaps[0];
        for (int j = 1; j <= n; j++) pre[j] = Math.Max(pre[j - 1], gaps[j]);
        for (int j = n; j >= 0; j--) suf[j] = Math.Max(suf[j + 1], gaps[j]);
        int best = 0;
        for (int i = 0; i < n; i++)
        {
            int d = endTime[i] - startTime[i];
            int merged = gaps[i] + gaps[i + 1];
            bool fitsElsewhere = (i >= 1 && pre[i - 1] >= d) || suf[i + 2] >= d;
            best = Math.Max(best, fitsElsewhere ? merged + d : merged);
        }
        return best;
    }
}
