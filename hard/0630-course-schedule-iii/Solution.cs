public class Solution
{
    public int ScheduleCourse(int[][] courses)
    {
        var sorted = courses.OrderBy(c => c[1]).ToArray();
        // Max-heap of durations: PriorityQueue is a min-heap, so use the negated duration as priority.
        var taken = new PriorityQueue<int, int>();
        int time = 0;
        foreach (var c in sorted)
        {
            int duration = c[0], lastDay = c[1];
            taken.Enqueue(duration, -duration);
            time += duration;
            if (time > lastDay) time -= taken.Dequeue(); // drop the longest course taken so far
        }
        return taken.Count;
    }
}
