public class MyCalendarThree
{
    // Sweep line: delta[t] = bookings starting at t minus bookings ending at t, kept sorted by t.
    private readonly SortedDictionary<int, int> delta = new();

    public int Book(int startTime, int endTime)
    {
        delta[startTime] = delta.GetValueOrDefault(startTime) + 1;
        delta[endTime] = delta.GetValueOrDefault(endTime) - 1;
        // Walk the times in order: the running sum is how many bookings cover that moment.
        int best = 0, running = 0;
        foreach (int d in delta.Values)
        {
            running += d;
            best = Math.Max(best, running);
        }
        return best;
    }
}
