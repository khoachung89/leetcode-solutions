public class Solution
{
    public int MinimumDeviation(int[] nums)
    {
        // Max-heap: PriorityQueue is a min-heap, so use the negated value as priority.
        var heap = new PriorityQueue<int, int>();
        int low = int.MaxValue;
        foreach (int v in nums)
        {
            int x = v % 2 == 1 ? v * 2 : v; // odd numbers can only grow once, so grow them now
            heap.Enqueue(x, -x);
            low = Math.Min(low, x);
        }
        int best = heap.Peek() - low;
        // Only shrinking the current maximum can reduce the spread.
        while (heap.Peek() % 2 == 0)
        {
            int top = heap.Dequeue() / 2;
            low = Math.Min(low, top);
            heap.Enqueue(top, -top);
            best = Math.Min(best, heap.Peek() - low);
        }
        return best;
    }
}
