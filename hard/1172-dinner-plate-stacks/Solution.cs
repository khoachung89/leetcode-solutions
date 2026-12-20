public class DinnerPlates
{
    private readonly int cap;
    private readonly List<Stack<int>> stacks = new(); // the last stack is always non-empty
    // Indexes that may have room; stale entries are skipped lazily.
    private readonly PriorityQueue<int, int> free = new();

    public DinnerPlates(int capacity)
    {
        cap = capacity;
    }

    public void Push(int val)
    {
        while (free.Count > 0 && (free.Peek() >= stacks.Count || stacks[free.Peek()].Count == cap)) free.Dequeue();
        if (free.Count > 0)
        {
            stacks[free.Peek()].Push(val);
        }
        else
        {
            var s = new Stack<int>();
            s.Push(val);
            stacks.Add(s);
            if (cap > 1) free.Enqueue(stacks.Count - 1, stacks.Count - 1);
        }
    }

    public int Pop()
    {
        if (stacks.Count == 0) return -1;
        return PopAtStack(stacks.Count - 1);
    }

    public int PopAtStack(int index)
    {
        if (index >= stacks.Count || stacks[index].Count == 0) return -1;
        if (stacks[index].Count == cap) free.Enqueue(index, index); // it is about to get room
        int val = stacks[index].Pop();
        while (stacks.Count > 0 && stacks[^1].Count == 0) stacks.RemoveAt(stacks.Count - 1);
        return val;
    }
}
