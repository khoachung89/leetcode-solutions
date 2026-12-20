public class StockPrice
{
    private readonly Dictionary<int, int> prices = new(); // timestamp -> latest price
    private int latest;
    // Both heaps may hold stale entries; priority is the price (negated for the max heap).
    private readonly PriorityQueue<(int Price, int Time), int> maxHeap = new();
    private readonly PriorityQueue<(int Price, int Time), int> minHeap = new();

    public StockPrice() { }

    public void Update(int timestamp, int price)
    {
        prices[timestamp] = price;
        latest = Math.Max(latest, timestamp);
        maxHeap.Enqueue((price, timestamp), -price);
        minHeap.Enqueue((price, timestamp), price);
    }

    public int Current() => prices[latest];

    public int Maximum() => Clean(maxHeap);

    public int Minimum() => Clean(minHeap);

    // Drop entries whose price was later corrected (lazy deletion).
    private int Clean(PriorityQueue<(int Price, int Time), int> heap)
    {
        while (heap.Peek().Price != prices[heap.Peek().Time]) heap.Dequeue();
        return heap.Peek().Price;
    }
}
