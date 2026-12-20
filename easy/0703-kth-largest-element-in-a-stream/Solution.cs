public class KthLargest
{
    private readonly int k;
    // min-heap holding the k largest values seen so far
    private readonly PriorityQueue<int, int> heap = new();

    public KthLargest(int k, int[] nums)
    {
        this.k = k;
        foreach (int x in nums) Add(x);
    }

    public int Add(int val)
    {
        if (heap.Count < k) heap.Enqueue(val, val);
        else if (val > heap.Peek()) heap.EnqueueDequeue(val, val); // push val, then drop the smallest
        return heap.Peek(); // the smallest of the top k is the k-th largest
    }
}
