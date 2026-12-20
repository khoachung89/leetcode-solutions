public class Solution
{
    public IList<int> BusiestServers(int k, int[] arrival, int[] load)
    {
        // Free servers are stored as "virtual" ids v >= i with v % k == server id, so the smallest
        // virtual id is the first free server at or after i % k, going round the circle.
        var free = new PriorityQueue<int, int>();
        for (int s = 0; s < k; s++) free.Enqueue(s, s);
        var busy = new PriorityQueue<int, long>(); // server id, by the time it becomes free
        var handled = new int[k];
        for (int i = 0; i < arrival.Length; i++)
        {
            long start = arrival[i];
            while (busy.TryPeek(out int done, out long freeAt) && freeAt <= start)
            {
                busy.Dequeue();
                int v = i + ((done - i) % k + k) % k;
                free.Enqueue(v, v);
            }
            if (free.Count == 0) continue; // every server is busy: the request is dropped
            int server = free.Dequeue() % k;
            handled[server]++;
            busy.Enqueue(server, start + load[i]);
        }
        int most = handled.Max();
        var result = new List<int>();
        for (int s = 0; s < k; s++) if (handled[s] == most) result.Add(s);
        return result;
    }
}
