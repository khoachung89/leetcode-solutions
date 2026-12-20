public class NumberContainers
{
    private readonly Dictionary<int, int> at = new(); // index -> number currently stored there
    // number -> min-heap of indexes (may hold stale ones)
    private readonly Dictionary<int, PriorityQueue<int, int>> heaps = new();

    public NumberContainers() { }

    public void Change(int index, int number)
    {
        at[index] = number;
        if (!heaps.TryGetValue(number, out var heap))
        {
            heap = new PriorityQueue<int, int>();
            heaps[number] = heap;
        }
        heap.Enqueue(index, index); // the old entry goes stale, removed lazily
    }

    public int Find(int number)
    {
        if (!heaps.TryGetValue(number, out var heap)) return -1;
        while (heap.Count > 0 && at[heap.Peek()] != number) heap.Dequeue(); // index now holds another number
        return heap.Count > 0 ? heap.Peek() : -1;
    }
}
