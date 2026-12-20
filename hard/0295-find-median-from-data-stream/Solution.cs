public class MedianFinder
{
    // The smaller half as a max-heap (priority = -value) and the larger half as a min-heap.
    private readonly PriorityQueue<int, int> low = new();
    private readonly PriorityQueue<int, int> high = new();

    public MedianFinder() { }

    public void AddNum(int num)
    {
        // Pass num through the smaller half so the largest of it moves up,
        // then rebalance so low has the same size as high or one more.
        low.Enqueue(num, -num);
        int top = low.Dequeue();
        high.Enqueue(top, top);
        if (high.Count > low.Count)
        {
            int back = high.Dequeue();
            low.Enqueue(back, -back);
        }
    }

    public double FindMedian()
    {
        if (low.Count > high.Count) return low.Peek();
        return ((long)low.Peek() + high.Peek()) / 2.0;
    }
}
