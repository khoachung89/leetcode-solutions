public class Solution
{
    // low: max-heap with the smaller half (priority = -value), high: min-heap with the larger half.
    // Removed values stay in the heaps until they reach a top (lazy deletion);
    // lowSize / highSize count only the live values.
    private readonly PriorityQueue<int, long> low = new();
    private readonly PriorityQueue<int, long> high = new();
    private readonly Dictionary<int, int> delayed = new();
    private int lowSize, highSize;

    public double[] MedianSlidingWindow(int[] nums, int k)
    {
        low.Clear();
        high.Clear();
        delayed.Clear();
        lowSize = highSize = 0;
        var result = new double[nums.Length - k + 1];
        for (int i = 0; i < nums.Length; i++)
        {
            Add(nums[i]);
            if (i >= k) Remove(nums[i - k]);
            if (i >= k - 1)
            {
                result[i - k + 1] = k % 2 == 1
                    ? low.Peek()
                    : ((double)low.Peek() + high.Peek()) / 2.0;
            }
        }
        return result;
    }

    private void Prune(PriorityQueue<int, long> heap)
    {
        while (heap.Count > 0 && delayed.TryGetValue(heap.Peek(), out int d) && d > 0)
        {
            delayed[heap.Peek()] = d - 1;
            heap.Dequeue();
        }
    }

    private void Rebalance()
    {
        // Keep live sizes equal, or low one larger.
        if (lowSize > highSize + 1)
        {
            int x = low.Dequeue();
            high.Enqueue(x, x);
            lowSize--;
            highSize++;
            Prune(low);
        }
        else if (lowSize < highSize)
        {
            int x = high.Dequeue();
            low.Enqueue(x, -(long)x);
            lowSize++;
            highSize--;
            Prune(high);
        }
    }

    private void Add(int x)
    {
        if (low.Count == 0 || x <= low.Peek())
        {
            low.Enqueue(x, -(long)x);
            lowSize++;
        }
        else
        {
            high.Enqueue(x, x);
            highSize++;
        }
        Rebalance();
    }

    private void Remove(int x)
    {
        delayed[x] = delayed.GetValueOrDefault(x) + 1;
        if (x <= low.Peek())
        {
            lowSize--;
            if (x == low.Peek()) Prune(low);
        }
        else
        {
            highSize--;
            if (high.Count > 0 && x == high.Peek()) Prune(high);
        }
        Rebalance();
    }
}
