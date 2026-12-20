public class Solution
{
    public int MaxEvents(int[][] events)
    {
        // Sweep the days; on each day attend the open event that ends soonest.
        Array.Sort(events, (x, y) => x[0].CompareTo(y[0]));
        var heap = new PriorityQueue<int, int>(); // end days of started, unattended events
        int n = events.Length, i = 0, day = 0, attended = 0;
        while (i < n || heap.Count > 0)
        {
            if (heap.Count == 0) day = Math.Max(day, events[i][0]); // jump over empty days
            while (i < n && events[i][0] <= day)
            {
                heap.Enqueue(events[i][1], events[i][1]);
                i++;
            }
            while (heap.Count > 0 && heap.Peek() < day) heap.Dequeue(); // already over
            if (heap.Count > 0)
            {
                heap.Dequeue();
                attended++;
                day++;
            }
        }
        return attended;
    }
}
