public class EventManager
{
    private readonly Dictionary<int, int> priority = new(); // active event id -> current priority
    // element (id, priority); ordered by highest priority, then smallest id; entries may be stale
    private readonly PriorityQueue<(int Id, int Pr), (int NegPr, int Id)> heap = new();

    public EventManager(int[][] events)
    {
        foreach (var e in events)
        {
            priority[e[0]] = e[1];
            heap.Enqueue((e[0], e[1]), (-e[1], e[0]));
        }
    }

    public void UpdatePriority(int eventId, int newPriority)
    {
        // push a fresh entry; the old one becomes stale and is skipped later
        priority[eventId] = newPriority;
        heap.Enqueue((eventId, newPriority), (-newPriority, eventId));
    }

    public int PollHighest()
    {
        while (heap.Count > 0)
        {
            var (id, pr) = heap.Dequeue();
            if (priority.TryGetValue(id, out int cur) && cur == pr)
            {
                priority.Remove(id);
                return id;
            }
        }
        return -1;
    }
}
