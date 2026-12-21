public class ExamTracker
{
    private readonly List<int> times = new();
    private readonly List<long> prefix = new() { 0 }; // prefix[i] = sum of the first i scores

    public ExamTracker() { }

    public void Record(int time, int score)
    {
        // times arrive in increasing order, so both lists stay sorted
        times.Add(time);
        prefix.Add(prefix[^1] + score);
    }

    public long TotalScore(int startTime, int endTime)
    {
        int lo = FirstAbove(startTime - 1L); // first exam at or after startTime
        int hi = FirstAbove(endTime); // first exam after endTime
        return lo < hi ? prefix[hi] - prefix[lo] : 0;
    }

    // index of the first recorded time greater than t
    private int FirstAbove(long t)
    {
        int lo = 0, hi = times.Count;
        while (lo < hi)
        {
            int mid = (lo + hi) / 2;
            if (times[mid] <= t) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
}
