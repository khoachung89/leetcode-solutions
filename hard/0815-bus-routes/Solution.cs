public class Solution
{
    public int NumBusesToDestination(int[][] routes, int source, int target)
    {
        if (source == target) return 0;
        // stop -> list of routes (buses) that serve it
        var busesAt = new Dictionary<int, List<int>>();
        for (int bus = 0; bus < routes.Length; bus++)
        {
            foreach (int stop in routes[bus])
            {
                if (!busesAt.TryGetValue(stop, out var list)) busesAt[stop] = list = new List<int>();
                list.Add(bus);
            }
        }

        // BFS over buses: level k = buses reachable with k rides
        var usedBus = new bool[routes.Length];
        var seenStop = new HashSet<int> { source };
        var queue = new Queue<int>();
        queue.Enqueue(source);
        int rides = 0;
        while (queue.Count > 0)
        {
            rides++;
            for (int size = queue.Count; size > 0; size--)
            {
                int stop = queue.Dequeue();
                if (!busesAt.TryGetValue(stop, out var buses)) continue;
                foreach (int bus in buses)
                {
                    if (usedBus[bus]) continue;
                    usedBus[bus] = true; // each route is expanded only once
                    foreach (int nxt in routes[bus])
                    {
                        if (nxt == target) return rides;
                        if (seenStop.Add(nxt)) queue.Enqueue(nxt);
                    }
                }
            }
        }
        return -1;
    }
}
