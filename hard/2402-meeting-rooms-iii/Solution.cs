public class Solution
{
    public int MostBooked(int n, int[][] meetings)
    {
        var sorted = meetings.OrderBy(m => m[0]).ToArray();
        var free = new PriorityQueue<int, int>();
        for (int i = 0; i < n; i++) free.Enqueue(i, i);
        // End times can exceed int range after many delays, so they are long.
        var busy = new PriorityQueue<int, (long End, int Room)>();
        var count = new int[n];
        foreach (var m in sorted)
        {
            long start = m[0], end = m[1];
            while (busy.Count > 0 && busy.TryPeek(out _, out var top) && top.End <= start)
            {
                int r = busy.Dequeue();
                free.Enqueue(r, r);
            }
            int room;
            if (free.Count > 0)
            {
                room = free.Dequeue();
                busy.Enqueue(room, (end, room));
            }
            else
            {
                busy.TryDequeue(out room, out var top);
                busy.Enqueue(room, (top.End + end - start, room));
            }
            count[room]++;
        }
        int best = 0;
        for (int room = 1; room < n; room++)
            if (count[room] > count[best]) best = room;
        return best;
    }
}
