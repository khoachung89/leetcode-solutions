public class SmallestInfiniteSet
{
    private int next = 1; // every number >= next is still in the set
    private readonly PriorityQueue<int, int> heap = new(); // numbers < next that were added back
    private readonly HashSet<int> inHeap = new();

    public SmallestInfiniteSet() { }

    public int PopSmallest()
    {
        if (heap.Count > 0)
        {
            int x = heap.Dequeue();
            inHeap.Remove(x);
            return x;
        }
        return next++;
    }

    public void AddBack(int num)
    {
        // numbers >= next are already present; so are those already in the heap
        if (num < next && inHeap.Add(num)) heap.Enqueue(num, num);
    }
}
