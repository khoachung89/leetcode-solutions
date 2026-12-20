public class MyCalendar
{
    // Booked intervals [start, end), sorted by start and pairwise disjoint.
    private readonly List<int> starts = new();
    private readonly List<int> ends = new();

    public bool Book(int startTime, int endTime)
    {
        // i = number of bookings that start at or before startTime
        int lo = 0, hi = starts.Count;
        while (lo < hi)
        {
            int mid = (lo + hi) / 2;
            if (starts[mid] <= startTime) lo = mid + 1;
            else hi = mid;
        }
        int i = lo;
        if (i > 0 && ends[i - 1] > startTime) return false; // the previous booking runs into the new one
        if (i < starts.Count && starts[i] < endTime) return false; // the next one starts too early
        starts.Insert(i, startTime);
        ends.Insert(i, endTime);
        return true;
    }
}
