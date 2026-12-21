public class TaskManager
{
    // taskId -> (userId, priority), the live state
    private readonly Dictionary<int, (int User, int Priority)> info = new();
    // min-heap on (-priority, -taskId); stale entries are skipped lazily
    private readonly PriorityQueue<(int Task, int User, int Priority), (long, long)> heap = new();

    public TaskManager(IList<IList<int>> tasks)
    {
        foreach (var t in tasks) Add(t[0], t[1], t[2]);
    }

    public void Add(int userId, int taskId, int priority)
    {
        info[taskId] = (userId, priority);
        heap.Enqueue((taskId, userId, priority), (-(long)priority, -(long)taskId));
    }

    public void Edit(int taskId, int newPriority)
    {
        Add(info[taskId].User, taskId, newPriority); // the old heap entry becomes stale
    }

    public void Rmv(int taskId)
    {
        info.Remove(taskId);
    }

    public int ExecTopTask()
    {
        while (heap.Count > 0)
        {
            var e = heap.Dequeue();
            if (info.TryGetValue(e.Task, out var cur) && cur.User == e.User && cur.Priority == e.Priority)
            {
                info.Remove(e.Task);
                return e.User;
            }
        }
        return -1;
    }
}
