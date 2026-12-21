public class Router
{
    private readonly int limit;
    private readonly Queue<(int src, int dst, int ts)> queue = new(); // packets in arrival order
    private readonly HashSet<(int, int, int)> seen = new();           // packets currently stored
    private readonly Dictionary<int, List<int>> times = new();        // destination -> timestamps (append only)
    private readonly Dictionary<int, int> head = new();               // destination -> first stored index

    public Router(int memoryLimit)
    {
        limit = memoryLimit;
    }

    private (int src, int dst, int ts) PopOldest()
    {
        var p = queue.Dequeue();
        seen.Remove(p);
        head[p.dst]++; // FIFO per destination too
        return p;
    }

    public bool AddPacket(int source, int destination, int timestamp)
    {
        var key = (source, destination, timestamp);
        if (seen.Contains(key)) return false;
        if (queue.Count == limit) PopOldest();
        queue.Enqueue(key);
        seen.Add(key);
        if (!times.ContainsKey(destination))
        {
            times[destination] = new List<int>();
            head[destination] = 0;
        }
        times[destination].Add(timestamp);
        return true;
    }

    public int[] ForwardPacket()
    {
        if (queue.Count == 0) return new int[0];
        var p = PopOldest();
        return new[] { p.src, p.dst, p.ts };
    }

    public int GetCount(int destination, int startTime, int endTime)
    {
        if (!times.TryGetValue(destination, out var arr)) return 0;
        int lo = head[destination];
        // first index in [lo, arr.Count) whose value passes the test
        int FirstWhere(Func<int, bool> ok)
        {
            int a = lo, b = arr.Count;
            while (a < b)
            {
                int mid = (a + b) / 2;
                if (ok(arr[mid])) b = mid;
                else a = mid + 1;
            }
            return a;
        }
        return FirstWhere(v => v > endTime) - FirstWhere(v => v >= startTime);
    }
}
