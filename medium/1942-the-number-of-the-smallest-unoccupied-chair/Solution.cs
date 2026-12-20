public class Solution
{
    public int SmallestChair(int[][] times, int targetFriend)
    {
        int n = times.Length;
        var order = Enumerable.Range(0, n).OrderBy(i => times[i][0]).ToArray();
        var free = new PriorityQueue<int, int>();          // freed chairs
        var busy = new PriorityQueue<int, (int, int)>();    // chair by (leaving time, chair)
        int nextNew = 0;
        foreach (int i in order)
        {
            int arrive = times[i][0], leave = times[i][1];
            while (busy.TryPeek(out int c, out var key) && key.Item1 <= arrive)
            {
                busy.Dequeue();
                free.Enqueue(c, c);
            }
            int chair = free.Count > 0 ? free.Dequeue() : nextNew++;
            if (i == targetFriend) return chair;
            busy.Enqueue(chair, (leave, chair));
        }
        return -1;
    }
}
